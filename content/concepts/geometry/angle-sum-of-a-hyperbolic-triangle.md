---
title: 쌍곡 삼각형의 각의 합
title_en: The Angle Sum of a Hyperbolic Triangle
aliases: [각의 결손, 쌍곡 삼각형의 외각, angle sum of a hyperbolic triangle, angular defect, defect of a triangle]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "쌍곡 삼각형의 세 각의 합이 언제나 π 보다 작음을 증명하고, 모자란 만큼을 각의 결손으로 정의한다. 삼각형을 한 꼭짓점과 맞은편 변의 점을 잇는 선분으로 나누면 결손은 두 조각의 결손의 합이다. 외각은 떨어져 있는 두 각의 합보다 크고, 대각선이 만나는 네 점의 네 각의 합은 2π 보다 작으며, 한 쌍곡 직선에 수직인 서로 다른 두 쌍곡 직선은 만나지 않는다."
requires: [real-number-arithmetic, order-properties-of-reals, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, hyperbolic-cosine-and-sine, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, hyperbolic-law-of-sines]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "11 Neutral plane, A Two angles of a triangle, 11.5 Proposition, p.84; B Three angles of a triangle, 11.10 Theorem, p.86–87; C The defect, 11.12 Classroom exercise, p.87; D Proving that something cannot be proved, 11.16 Theorem, p.88; 13 Geometry of the h-plane, A The angle of parallelism, 13.2 Exercise, p.104; D Hyperbolic triangles, 13.10 Theorem, p.107–108"
    checked: original
    note: "출처는 평행선에 관한 공리를 쓰지 않는 neutral plane 에서 각의 합이 π 이하라는 것(11.10)을 르장드르의 증명으로 보이고, 원판에서 원호와 유클리드 선분을 견주어 한 h-line 위에 있지 않은 h-triangle 의 defect 가 양수라는 것(13.10)을 얻는다. 이 항목은 각의 코사인 법칙에서 부등식을 얻는다. (2)는 11.12 와 같은 내용이고 출처는 연습문제로 둔다. 11.16 의 (e)와 (f)는 defect 가 0 인 삼각형이 있는 것과 네 각이 모두 직각인 사각형이 있는 것이 저마다 neutral plane 이 유클리드 평면인 것과 같다는 말인데, 출처는 증명하지 않는다고 밝힌다. (4)는 𝔥 에서 뒤의 사각형이 없음을 뜻한다. (5)의 마지막 문장은 13.2 의 한 방향, 곧 공통수선을 갖는 서로 다른 두 h-line 이 만나지 않는다는 것을 담는다."
  - ref: martelli-geometric-topology
    loc: "2.1.6 The Poincaré disc, Exercise 2.1.18 앞의 설명, p.51, Figure 2.3, p.52; 2.2.4 Incident, parallel, and ultraparallel subspaces, Proposition 2.2.3, p.60–61; 3.2.3 Polygons, Proposition 3.2.9 와 그 뒤, p.80–81"
    checked: original
    note: "출처는 원판의 그림에서 α + β + γ < π 임을 쉽게 확인한다고 적는다. (1)의 진술이다. 3.2.9 는 다각형의 넓이를 안쪽 각으로 적는 식이고, 삼각형이면 넓이가 이 항목의 각의 결손과 같다. 2.2.3 은 두 부분공간이 무한원까지 만나지 않으면 둘에 모두 수직인 측지선이 정확히 하나 있다고 하는데, (5)의 마지막 문장과는 방향이 거꾸로이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, C Uniqueness of a perpendicular, 5.6 Theorem, p.38–39; F The perpendicular is shortest, 5.14 Classroom exercise, p.42; 12 Hyperbolic plane, A The conformal disc model, 12.5 Exercise, p.93"
    checked: original
    note: "5.14 는 한 각이 직각이거나 둔각이면 나머지 두 각이 예각이라는 연습문제로 (5)의 첫 문장이다. 5.6 과 12.5 는 한 점에서 한 직선에 그은 수선이 하나라는 것이고, 마지막 확인 질문과 같은 내용이다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.92; Exercises 3.2 의 2, p.97"
    checked: original
    note: "출처는 가우스–보네 정리의 따름으로 측지선 삼각형의 넓이가 π 에서 세 각의 합을 뺀 것이라고 적는다. 이 수가 이 항목의 각의 결손이다. 연습문제 2 는 한 측지선에 수직인 두 측지선에 대해 무엇을 말할 수 있는지 묻는데, (5)의 마지막 문장이 답의 하나이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 직선과 이상점은 [[hyperbolic-line|쌍곡 직선]], 쌍곡 선분은 [[hyperbolic-segments-and-rays|쌍곡 선분과 반직선]], 쌍곡 각 $\angle_P(Q, R)$와 두 쌍곡 직선의 수직은 [[hyperbolic-angle|쌍곡 각]], 쌍곡 삼각형 $PQR$와 그 각 $\alpha$, $\beta$, $\gamma$(차례로 꼭짓점 $P$, $Q$, $R$의 각)는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 것이다. 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다.

**각의 결손.** 각이 $\alpha$, $\beta$, $\gamma$인 쌍곡 삼각형에 대하여 실수
$$
\pi - (\alpha + \beta + \gamma)
$$
를 그 삼각형의 **각의 결손**(angular defect)이라 한다.

다음이 성립한다. 아래에서 $PQR$는 쌍곡 삼각형이다.

1. (**각의 합**) $\alpha + \beta + \gamma < \pi$이다. 곧 각의 결손은 $0$보다 크고 $\pi$보다 작다.
2. (**각의 결손의 덧셈**) $S \in [Q, R]_{\mathfrak{H}}$이고 $S$가 $Q$도 $R$도 아니면, $PQS$와 $PSR$는 쌍곡 삼각형이고 $PQR$의 각의 결손은 $PQS$의 각의 결손과 $PSR$의 각의 결손의 합이다. 따라서 두 조각의 각의 결손은 저마다 $PQR$의 각의 결손보다 작다.
3. (외각) $S \in \mathfrak{H}$이고 $S \ne R$, $R \in [Q, S]_{\mathfrak{H}}$이면
   $$
   \alpha + \beta < \angle_R(P, S)
   $$
   이다.
4. (**대각선이 만나는 네 점**) $\mathfrak{H}$의 네 점 $P_1$, $P_2$, $P_3$, $P_4$ 가운데 어느 셋도 한 쌍곡 직선에 들지 않고 $[P_1, P_3]_{\mathfrak{H}}$와 $[P_2, P_4]_{\mathfrak{H}}$가 만나면
   $$
   \begin{aligned}
   &\angle_{P_1}(P_4, P_2) + \angle_{P_2}(P_1, P_3) \\
   &\quad + \angle_{P_3}(P_2, P_4) \\
   &\quad + \angle_{P_4}(P_3, P_1) < 2\pi
   \end{aligned}
   $$
   이다. 특히 네 각이 모두 $\pi/2$일 수 없고, 세 각이 $\pi/2$이면 나머지 하나는 $\pi/2$보다 작다.
5. (직각이거나 둔각인 각) 쌍곡 삼각형의 세 각 가운데 $\pi/2$ 이상인 것은 많아야 하나이다. 한 쌍곡 직선에 수직인 서로 다른 두 쌍곡 직선은 만나지 않는다.
:::

:::english
Hyperbolic lines, ideal points, hyperbolic segments, the hyperbolic angle $\angle_P(Q, R)$, perpendicularity of two hyperbolic lines, a hyperbolic triangle $PQR$ with its angles $\alpha$, $\beta$, $\gamma$ (at the vertices $P$, $Q$, $R$ in turn), and $\pi$ are those of their entries.

**Angular defect.** For a hyperbolic triangle with angles $\alpha$, $\beta$, $\gamma$, the real number
$$
\pi - (\alpha + \beta + \gamma)
$$
is called the **angular defect** of the triangle.

The following hold. Below, $PQR$ is a hyperbolic triangle.

1. (**Angle sum**) $\alpha + \beta + \gamma < \pi$. That is, the angular defect is greater than $0$ and less than $\pi$.
2. (**Additivity of the angular defect**) If $S \in [Q, R]_{\mathfrak{H}}$ and $S$ is neither $Q$ nor $R$, then $PQS$ and $PSR$ are hyperbolic triangles, and the angular defect of $PQR$ is the sum of the angular defects of $PQS$ and $PSR$. Hence each of the two pieces has smaller angular defect than $PQR$.
3. (Exterior angles) If $S \in \mathfrak{H}$, $S \ne R$ and $R \in [Q, S]_{\mathfrak{H}}$, then
   $$
   \alpha + \beta < \angle_R(P, S).
   $$
4. (**Four points with crossing diagonals**) If no three of the four points $P_1$, $P_2$, $P_3$, $P_4$ of $\mathfrak{H}$ lie on one hyperbolic line and $[P_1, P_3]_{\mathfrak{H}}$ meets $[P_2, P_4]_{\mathfrak{H}}$, then
   $$
   \begin{aligned}
   &\angle_{P_1}(P_4, P_2) + \angle_{P_2}(P_1, P_3) \\
   &\quad + \angle_{P_3}(P_2, P_4) \\
   &\quad + \angle_{P_4}(P_3, P_1) < 2\pi.
   \end{aligned}
   $$
   In particular the four angles cannot all be $\pi/2$, and if three of them are $\pi/2$, the remaining one is less than $\pi/2$.
5. (Right and obtuse angles) At most one of the three angles of a hyperbolic triangle is at least $\pi/2$. Two distinct hyperbolic lines perpendicular to the same hyperbolic line do not meet.
:::

## 직관

유클리드 삼각형의 세 각은 합이 꼭 $\pi$입니다. 쌍곡 삼각형에서는 변이 안쪽으로 휘어 들어간 것처럼 보이고, 그만큼 꼭짓점이 뾰족해져 합이 $\pi$에 못 미칩니다. 원판에서 꼭짓점 하나를 중심에 놓고 그려 보면 두 변은 곧은 반지름이고 나머지 한 변만 중심 쪽으로 휜 원호여서 이 모습이 잘 보입니다.

모자란 만큼, 곧 각의 결손은 삼각형을 자르면 조각마다 나뉘어 들어갑니다. 자르는 선분이 닿은 점에서 새로 생기는 두 각의 합이 $\pi$이기 때문입니다. 크기를 재는 양처럼 더해진다는 점이 중요합니다. 작은 삼각형은 결손이 작아 유클리드 삼각형과 비슷하고, 결손이 큰 삼각형은 크게 벌어져 있습니다. 하지만 결손은 아무리 커도 $\pi$를 넘지 못합니다.

직사각형을 그릴 수 없다는 것도 여기서 나옵니다. 네모를 대각선으로 자르면 삼각형 둘이 되고, 각의 합은 $2\pi$보다 작아야 합니다. 세 각을 직각으로 맞추면 마지막 각은 반드시 예각이 됩니다.

## 증명

:::idea
각의 코사인 법칙에서 $\cosh a > 1$이므로 $\cos\alpha > -\cos(\beta + \gamma)$이다. $\beta + \gamma \le \pi$이면 이 부등식이 곧 결론이다. $\beta + \gamma > \pi$일 수 없다는 것만 따로 보이면 되고, 그것은 같은 부등식을 다른 꼭짓점에 써서 얻는다. 나머지는 각의 덧셈과 (1)을 합친 것이다.
:::

:::hint
$\beta + \gamma > \pi$라고 가정하면 $\alpha < \beta + \gamma - \pi$이다. 이때 $\alpha$는 $\beta$, $\gamma$와 견주어 어떤가?
:::

:::proof
"각 (7)"은 [[hyperbolic-angle|쌍곡 각]], "코사인 (4)"는 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], "사인 (3)"은 [[hyperbolic-law-of-sines|쌍곡 사인 법칙과 각의 코사인 법칙]], "아크 (1)"은 [[inverse-cosine|아크코사인]]의 번호이다.

**1의 증명.** 코사인 (4)에 의해 $0 < \alpha, \beta, \gamma < \pi$이고 $a > 0$이다. 사인 (3)과 $\sin\beta\sin\gamma > 0$, $\cosh a > 1$에서
$$
\begin{aligned}
\cos\alpha &> -\cos\beta\cos\gamma + \sin\beta\sin\gamma \\
&= -\cos(\beta + \gamma)
\end{aligned}
$$
이다([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)).

$\beta + \gamma \le \pi$이면 $0 \le \pi - \beta - \gamma \le \pi$이고 $-\cos(\beta + \gamma) = \cos(\pi - \beta - \gamma)$이다(아크 (1)의 (iii)). $\cos$는 $[0, \pi]$에서 순감소이므로 $\alpha < \pi - \beta - \gamma$이다. 곧 두 각의 합이 $\pi$ 이하이면 세 각의 합은 $\pi$보다 작다. 이 말은 어느 두 각에 대해서도 성립한다.

$\beta + \gamma > \pi$라 하자. $0 < \beta + \gamma - \pi < \pi$이고 $-\cos(\beta + \gamma) = \cos(\beta + \gamma - \pi)$이므로 $\alpha < \beta + \gamma - \pi$이다. $\gamma < \pi$이므로 $\alpha < \beta$이다. $\alpha + \gamma \le \pi$이면 앞 문단에 의해 $\alpha + \beta + \gamma < \pi$가 되어 $\beta + \gamma > \pi$와 어긋난다. $\alpha + \gamma > \pi$이면 꼭짓점의 순서를 바꾸어 같은 논법을 쓰면 $\beta < \alpha + \gamma - \pi < \alpha$가 되어 $\alpha < \beta$와 어긋난다. 따라서 $\beta + \gamma > \pi$일 수 없다. 세 각이 양수이므로 각의 결손은 $\pi$보다 작다.

**2의 증명.** $S$는 $Q$, $R$를 지나는 쌍곡 직선 $L$에 들고 $P \notin L$이다. $P$, $Q$, $S$를 모두 원소로 갖는 쌍곡 직선이 있으면 서로 다른 두 점 $Q$, $S$를 지나므로 $L$과 같아야 하는데([[hyperbolic-line|쌍곡 직선]]의 (3)) $P \notin L$이다. 따라서 $PQS$는 쌍곡 삼각형이고 $PSR$도 그렇다. 각 (7)의 첫 식에서 $\angle_P(Q, S) + \angle_P(S, R) = \alpha$이고, 마지막 문장을 꼭짓점 $S$에 쓰면 $\angle_S(Q, P) + \angle_S(P, R) = \pi$이다. $S$는 $Q$에서 $R$를 향한 반직선에 들므로 $\angle_Q(S, P) = \beta$이고, 같은 까닭으로 $\angle_R(P, S) = \gamma$이다. 두 삼각형의 여섯 각의 합은 $\alpha + \beta + \gamma + \pi$이므로 각의 결손의 합은
$$
\begin{aligned}
&2\pi - (\alpha + \beta + \gamma + \pi) \\
&\quad = \pi - (\alpha + \beta + \gamma)
\end{aligned}
$$
이다. (1)에 의해 두 결손은 양수이므로 저마다 전체보다 작다.

**3의 증명.** $R \in [Q, S]_{\mathfrak{H}}$이고 $R$는 $Q$도 $S$도 아니므로 각 (7)의 마지막 문장에 의해 $\angle_R(Q, P) + \angle_R(P, S) = \pi$이다. 따라서 $\angle_R(P, S) = \pi - \gamma > \alpha + \beta$이다.

**4의 증명.** 만나는 점 하나를 $X$라 하자. $X = P_1$이면 $P_1 \in [P_2, P_4]_{\mathfrak{H}}$가 되어 세 점 $P_1$, $P_2$, $P_4$가 한 쌍곡 직선에 들므로 어긋난다. 같은 까닭으로 $X$는 네 점 가운데 어느 것도 아니다. $X \in [P_2, P_4]_{\mathfrak{H}}$이므로 각 (7)에 의해 $\angle_{P_1}(P_4, X) + \angle_{P_1}(X, P_2) = \angle_{P_1}(P_4, P_2)$이고, $X$는 $P_1$에서 $P_3$을 향한 반직선에 들므로
$$
\begin{aligned}
&\angle_{P_1}(P_4, P_2) \\
&\quad = \angle_{P_1}(P_4, P_3) + \angle_{P_1}(P_3, P_2)
\end{aligned}
$$
이다. 꼭짓점 $P_3$에서도 $\angle_{P_3}(P_2, P_4) = \angle_{P_3}(P_2, P_1) + \angle_{P_3}(P_1, P_4)$이다. 그러므로 네 각의 합은 쌍곡 삼각형 $P_1P_2P_3$과 $P_1P_3P_4$의 여섯 각의 합이고, (1)에 의해 $2\pi$보다 작다. 뒤 문장은 이 부등식에서 곧바로 나온다.

**5의 증명.** 두 각이 $\pi/2$ 이상이면 합이 $\pi$ 이상이므로 (1)과 어긋난다. $L_1$, $L_2$가 $L$과 각각 $Q$, $R$에서 수직으로 만나는 서로 다른 쌍곡 직선이고 $P \in L_1 \cap L_2$라 하자. $Q = R$이면 각 (8)에 의해 $L_1 = L_2$이므로 $Q \ne R$이다. $P \in L$이면 서로 다른 두 쌍곡 직선은 많아야 한 점에서 만나므로([[hyperbolic-line|쌍곡 직선]]의 (4)) $P = Q$이고 $P = R$가 되어 어긋난다. 따라서 $P \notin L$이고 $PQR$는 $Q$와 $R$에서의 각이 모두 $\pi/2$인 쌍곡 삼각형이다. 이것은 앞의 말과 어긋난다.
:::

## 예시와 반례

:::example[두 삼각형의 각의 결손]
세 변의 길이가 $1$, $1$, $1$이면 세 각은 약 $0.9188$씩이고 각의 결손은 약 $0.3852$입니다. 세 변의 길이가 $3$, $4$, $5$이면 세 각은 약 $0.0918$, $0.2524$, $0.7463$이고 각의 결손은 약 $2.0511$입니다. 유클리드 평면에서 직각이었던 가장 큰 각이 여기서는 약 $42.8$도입니다. 세 변의 길이가 $0.03$, $0.04$, $0.05$이면 각의 결손은 약 $0.0006$에 지나지 않습니다.
:::

:::example[삼각형을 둘로 나눈 각의 결손]
$P = i$, $Q = 2i$, $R = 1 + i$인 쌍곡 삼각형의 각의 결손은 약 $0.2838$입니다. $a = b$이므로 $\alpha = \beta$입니다. 변 $[P, Q]_{\mathfrak{H}}$의 쌍곡 중점 $\sqrt{2}\,i$와 $R$를 이으면 두 조각은 세 변의 길이가 같은 두 삼각형이고, 각의 결손은 저마다 절반인 약 $0.1419$입니다.
:::

:::counterexample[쌍곡 선분을 유클리드 선분으로 바꾸어 잰 각]
같은 세 점 $i$, $2i$, $1 + i$를 유클리드 선분으로 잇고 각을 재면 $\tfrac{\pi}{2}$, $\tfrac{\pi}{4}$, $\tfrac{\pi}{4}$로 합이 $\pi$입니다. (1)은 쌍곡 선분을 따라 잰 각에 관한 말이고, 이때의 각은 약 $1.1071$, $1.1071$, $0.6435$입니다.
:::

## 확인 질문

:::check[쌍곡 삼각형의 한 각이 $\pi/2$이면 나머지 두 각의 합은 어떤 범위에 있는가?]
(1)에 의해 $0$보다 크고 $\pi/2$보다 작습니다. 유클리드 직각삼각형에서는 꼭 $\pi/2$입니다.
:::

:::check[한 쌍곡 직선 밖의 점 $P$에서 그 직선에 수직인 쌍곡 직선을 둘 그을 수 있는가?]
그을 수 없습니다. $P$를 지나는 서로 다른 두 쌍곡 직선이 모두 그 직선에 수직이면 둘은 $P$에서 만나는데, (5)에 의해 한 쌍곡 직선에 수직인 서로 다른 두 쌍곡 직선은 만나지 않습니다.
:::
