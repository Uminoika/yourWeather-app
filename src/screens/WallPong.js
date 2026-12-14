import { useEffect, useRef, useState } from "react";
import {
	PanResponder,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const WALL_HEIGHT = 14;
const BALL_SIZE = 18;
const PADDLE_WIDTH = 96;
const PADDLE_HEIGHT = 16;
const PADDLE_BOTTOM_OFFSET = 44;
const INITIAL_SPEED = 5.5;

export default function WallPong() {
	const [arena, setArena] = useState({ width: 0, height: 0 });
	const [score, setScore] = useState(0);
	const [bestScore, setBestScore] = useState(0);
	const [gameOver, setGameOver] = useState(false);

	const arenaRef = useRef({ width: 0, height: 0 });
	const ballRef = useRef({ x: 120, y: 120, vx: INITIAL_SPEED, vy: -INITIAL_SPEED });
	const paddleXRef = useRef(100);
	const scoreRef = useRef(0);
	const bestScoreRef = useRef(0);
	const gameOverRef = useRef(false);

	const ballViewRef = useRef(null);
	const paddleViewRef = useRef(null);

	const syncVisuals = () => {
		const { x, y } = ballRef.current;
		if (ballViewRef.current) {
			ballViewRef.current.setNativeProps({
				style: { transform: [{ translateX: x }, { translateY: y }] },
			});
		}
		if (paddleViewRef.current) {
			paddleViewRef.current.setNativeProps({
				style: { transform: [{ translateX: paddleXRef.current }] },
			});
		}
	};

	const startNewGame = (w = arenaRef.current.width, h = arenaRef.current.height) => {
		if (!w || !h) return;
		const startX = Math.max(0, (w - BALL_SIZE) / 2);
		const startY = Math.max(WALL_HEIGHT + 10, h * 0.35);
		const dirX = Math.random() < 0.5 ? -1 : 1;

		ballRef.current = {
			x: startX,
			y: startY,
			vx: dirX * INITIAL_SPEED,
			vy: -INITIAL_SPEED,
		};
		paddleXRef.current = Math.max(0, (w - PADDLE_WIDTH) / 2);
		scoreRef.current = 0;
		gameOverRef.current = false;

		setScore(0);
		setGameOver(false);
		syncVisuals();
	};

	const panResponder = useRef(
		PanResponder.create({
			onStartShouldSetPanResponder: () => true,
			onMoveShouldSetPanResponder: () => true,
			onPanResponderMove: (_, gestureState) => {
				const maxX = Math.max(0, arenaRef.current.width - PADDLE_WIDTH);
				const nextX = Math.min(
					maxX,
					Math.max(0, paddleXRef.current + gestureState.dx)
				);
				paddleXRef.current = nextX;
				gestureState.dx = 0;
				syncVisuals();
			},
		})
	).current;

	useEffect(() => {
		let frameId;

		const step = () => {
			const { width, height } = arenaRef.current;
			if (width > 0 && height > 0 && !gameOverRef.current) {
				const ball = ballRef.current;
				let nextX = ball.x + ball.vx;
				let nextY = ball.y + ball.vy;
				let nextVx = ball.vx;
				let nextVy = ball.vy;

				// Left / Right walls
				if (nextX <= 0) {
					nextX = 0;
					nextVx = Math.abs(nextVx);
				} else if (nextX + BALL_SIZE >= width) {
					nextX = width - BALL_SIZE;
					nextVx = -Math.abs(nextVx);
				}

				// Top wall (scoring rally)
				if (nextY <= WALL_HEIGHT) {
					nextY = WALL_HEIGHT;
					nextVy = Math.abs(nextVy);
					scoreRef.current += 1;
					setScore(scoreRef.current);
					if (scoreRef.current > bestScoreRef.current) {
						bestScoreRef.current = scoreRef.current;
						setBestScore(scoreRef.current);
					}
				}

				// Paddle collision
				const paddleTop = height - PADDLE_BOTTOM_OFFSET - PADDLE_HEIGHT;
				const paddleBottom = paddleTop + PADDLE_HEIGHT;
				const paddleLeft = paddleXRef.current;
				const paddleRight = paddleLeft + PADDLE_WIDTH;

				const hitVertically =
					nextVy > 0 &&
					ball.y + BALL_SIZE <= paddleBottom &&
					nextY + BALL_SIZE >= paddleTop;
				const hitHorizontally =
					nextX + BALL_SIZE >= paddleLeft && nextX <= paddleRight;

				if (hitVertically && hitHorizontally) {
					nextY = paddleTop - BALL_SIZE;
					const hitOffset =
						(nextX + BALL_SIZE / 2 - (paddleLeft + PADDLE_WIDTH / 2)) /
						(PADDLE_WIDTH / 2);
					const speed = Math.min(12, Math.hypot(nextVx, nextVy) * 1.04);
					const bounceAngle = hitOffset * (Math.PI / 3); // up to 60 deg
					nextVx = speed * Math.sin(bounceAngle);
					nextVy = -Math.abs(speed * Math.cos(bounceAngle));
				}

				// Bottom miss -> Game Over
				if (nextY > height) {
					gameOverRef.current = true;
					setGameOver(true);
				}

				ball.x = nextX;
				ball.y = nextY;
				ball.vx = nextVx;
				ball.vy = nextVy;
				syncVisuals();
			}

			frameId = requestAnimationFrame(step);
		};

		frameId = requestAnimationFrame(step);
		return () => cancelAnimationFrame(frameId);
	}, []);

	const handleLayout = (e) => {
		const { width, height } = e.nativeEvent.layout;
		const firstMeasure = arenaRef.current.width === 0 && arenaRef.current.height === 0;
		arenaRef.current = { width, height };
		setArena({ width, height });
		if (firstMeasure && width > 0 && height > 0) {
			startNewGame(width, height);
		}
	};

	return (
		<SafeAreaView style={styles.container} edges={["left", "right", "bottom"]}>
			<View style={styles.hud}>
				<Text style={styles.hudText}>Score: {score}</Text>
				<Text style={styles.hudText}>Best: {bestScore}</Text>
			</View>

			<View
				style={styles.arena}
				onLayout={handleLayout}
				{...panResponder.panHandlers}
			>
				<View style={styles.wall} />

				{arena.width > 0 && (
					<>
						<View
							ref={ballViewRef}
							style={[
								styles.ball,
								{
									transform: [
										{ translateX: ballRef.current.x },
										{ translateY: ballRef.current.y },
									],
								},
							]}
						/>
						<View
							ref={paddleViewRef}
							style={[
								styles.paddle,
								{
									transform: [{ translateX: paddleXRef.current }],
								},
							]}
						/>
					</>
				)}

				{gameOver && (
					<View style={styles.overlay}>
						<Text style={styles.gameOverTitle}>Game Over</Text>
						<Text style={styles.gameOverScore}>Score: {score}</Text>
						<TouchableOpacity style={styles.button} onPress={() => startNewGame()}>
							<Text style={styles.buttonText}>Play Again</Text>
						</TouchableOpacity>
					</View>
				)}
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: "#0f172a" },
	hud: {
		flexDirection: "row",
		justifyContent: "space-between",
		paddingHorizontal: 16,
		paddingVertical: 10,
	},
	hudText: { color: "#f8fafc", fontSize: 16, fontWeight: "700" },
	arena: {
		flex: 1,
		marginHorizontal: 12,
		marginBottom: 12,
		borderRadius: 12,
		backgroundColor: "#1e293b",
		overflow: "hidden",
		position: "relative",
	},
	wall: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		height: WALL_HEIGHT,
		backgroundColor: "#94a3b8",
	},
	ball: {
		position: "absolute",
		top: 0,
		left: 0,
		width: BALL_SIZE,
		height: BALL_SIZE,
		borderRadius: BALL_SIZE / 2,
		backgroundColor: "#38bdf8",
	},
	paddle: {
		position: "absolute",
		bottom: PADDLE_BOTTOM_OFFSET,
		left: 0,
		width: PADDLE_WIDTH,
		height: PADDLE_HEIGHT,
		borderRadius: PADDLE_HEIGHT / 2,
		backgroundColor: "#f8fafc",
	},
	overlay: {
		...StyleSheet.absoluteFillObject,
		backgroundColor: "rgba(15, 23, 42, 0.8)",
		alignItems: "center",
		justifyContent: "center",
		gap: 10,
	},
	gameOverTitle: { color: "#f8fafc", fontSize: 26, fontWeight: "800" },
	gameOverScore: { color: "#cbd5e1", fontSize: 18 },
	button: {
		marginTop: 6,
		paddingHorizontal: 20,
		paddingVertical: 10,
		borderRadius: 8,
		backgroundColor: "#38bdf8",
	},
	buttonText: { color: "#0f172a", fontSize: 16, fontWeight: "700" },
});