---
title: 평면의 가케야 집합의 상자 차원
title_en: The Box Dimension of Plane Kakeya Sets
aliases: [가케야 집합의 상자 차원, 평면의 가케야 추측, box dimension of Kakeya sets, Kakeya sets in the plane]
kind: theorem
field: measure-theory
msc: ["28A75", "28A80"]
level: undergrad
summary: "모든 방향의 길이 1 인 선분을 품는 평면의 콤팩트 집합은 부피가 0 이더라도 상자 차원이 2 이다. 선분을 조금 부풀린 직사각형들이 서로 적게 겹친다는 것과 코시–슈바르츠 부등식으로 만나는 모눈 칸의 수를 아래에서 누른다."
requires: [set, subset, finite-set, finite-sum-of-reals, sum-over-a-finite-set, mathematical-induction, order-properties-of-reals, absolute-value, power-of-a-real-number, real-power, bernoulli-inequality, cosine-and-sine, trigonometric-addition-formulas, derivatives-of-cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, euclidean-metric-on-rn, determinant, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, volume-under-linear-map, indicator-function, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, covering-number-at-a-scale, box-dimension, box-dimension-by-grids, properties-of-box-dimension, besicovitch-set]
proof: full
sources:
  - ref: babichenko-kakeya-hunter
    loc: "1절 (p.2), Proposition 1.5 (p.3), Proposition 6.4 와 그 증명 (p.15–17)"
    checked: original
    note: "출처는 가케야 집합의 ε-근방의 부피가 작은 ε 에서 1/(2 log(1/ε)) 이상임을 증명한다. 방향이 고르게 놓인 선분을 직사각형으로 부풀리고, 두 직사각형의 교집합의 넓이를 사이의 각의 사인으로 누른 뒤 코시–슈바르츠 부등식을 쓴다. 이 항목의 증명은 이 줄거리를 따르고, 결론을 근방의 부피 대신 만나는 이진 정사각형의 개수로 적는다. 상수는 이 항목의 것이다. 출처의 1절은 평면의 가케야 집합의 하우스도르프 차원과 민코프스키 차원이 모두 2 라는 것을 데이비스의 결과로 적는다."
  - ref: hickman-kakeya-conjecture
    loc: "5.1절 (p.14)"
    checked: original
    note: "출처는 평면의 가케야 집합의 차원이 모두 2 라는 것을 데이비스와 코르도바의 결과로 적고 증명은 다른 문헌에 맡긴다. 이 항목이 증명하는 것은 상자 차원에 관한 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 가케야 집합과 베시코비치 집합은 [[besicovitch-set|베시코비치 집합]]의 것이고, 상자 차원 $\dim_{\mathrm B}$는 [[box-dimension]]의 것이다. $G(E, \delta)$는 $E$와 만나는, 변의 길이가 $\delta$인 격자 정육면체의 개수로 [[box-dimension-by-grids|격자로 세기]]의 것이다.

1. (칸의 개수) $k$가 $0$ 이상인 정수이고 $M = 2^k$이라 하자. $E \subseteq \mathbb{R}^2$가 유계이고, $0 \le i < M$인 모든 정수 $i$에 대하여 $\theta_i = \dfrac{i\pi}{M}$로 두면 $0 \le \tau \le 1$인 모든 $\tau$에서
   $$
   q + \tau(\cos\theta_i, \sin\theta_i) \in E
   $$
   인 $q \in \mathbb{R}^2$가 있다고 하자. 그러면
   $$
   G(E, 2^{-k}) \ge \frac{2}{9(4k + 1)} \cdot 4^k
   $$
   이다.
2. (가케야 집합의 상자 차원) $K \subseteq \mathbb{R}^2$가 가케야 집합이면 $K$는 상자 차원이 있고 $\dim_{\mathrm B} K = 2$이다.
3. (베시코비치 집합) $K \subseteq \mathbb{R}^2$가 베시코비치 집합이면, 부피가 $0$이지만 $\dim_{\mathrm B} K = 2$이다. 이때 $4^{-k} G(K, 2^{-k})$은 $k$가 커질 때 $0$으로 가고, $0$ 이상인 모든 정수 $k$에서 $\dfrac{2}{9(4k + 1)}$ 이상이다.
:::

:::english
$\mathbb{R}^2$ carries the Euclidean metric. Kakeya sets and Besicovitch sets are those of the entry on Besicovitch sets, $\dim_{\mathrm B}$ is the box dimension, and $G(E, \delta)$ is the number of grid cubes of side $\delta$ that meet $E$.

1. (Number of squares) Let $k \ge 0$ be an integer and $M = 2^k$. Let $E \subseteq \mathbb{R}^2$ be bounded, and suppose that for every integer $i$ with $0 \le i < M$, writing $\theta_i = \frac{i\pi}{M}$, there is $q \in \mathbb{R}^2$ with $q + \tau(\cos\theta_i, \sin\theta_i) \in E$ for all $0 \le \tau \le 1$. Then
   $$
   G(E, 2^{-k}) \ge \frac{2}{9(4k + 1)} \cdot 4^k.
   $$
2. (Box dimension of Kakeya sets) Every Kakeya set $K \subseteq \mathbb{R}^2$ has a box dimension, and $\dim_{\mathrm B} K = 2$.
3. (Besicovitch sets) A Besicovitch set $K \subseteq \mathbb{R}^2$ has content zero, but $\dim_{\mathrm B} K = 2$. In this case $4^{-k} G(K, 2^{-k})$ tends to $0$ as $k$ grows, and it is at least $\frac{2}{9(4k + 1)}$ for every integer $k \ge 0$.
:::

## 직관

[[besicovitch-set|베시코비치 집합]]은 모든 방향의 선분을 품으면서 넓이가 $0$입니다. 선분을 교묘하게 겹쳐 놓았기 때문입니다. 그렇다면 겹치는 솜씨를 더 부려 차원까지 낮출 수 있을까요? 평면에서 상자 차원은 낮출 수 없습니다.

눈금 $\delta = 2^{-k}$에서 봅시다. 방향이 $\frac{\pi}{M}$씩 다른 선분 $M = 2^k$개를 폭 $2\delta$인 직사각형으로 부풀리면, 직사각형 하나의 넓이가 $2\delta$이므로 넓이의 합은 $2$입니다. 두 직사각형이 만나는 곳은 사이의 각이 클수록 작습니다. 각이 $\frac{n\pi}{M}$이면 겹치는 넓이는 $\frac{\delta}{n}$의 상수배를 넘지 못합니다. 그래서 한 직사각형이 다른 모든 직사각형과 겹치는 넓이의 합은 $\delta\left(1 + \frac12 + \frac13 + \cdots\right)$의 상수배, 곧 $k\delta$의 상수배 이하입니다. 직사각형들은 평균해서 $k$의 상수배보다 많이 포개질 수 없고, 합집합의 넓이는 $\frac1k$의 상수배보다 작아질 수 없습니다.

넓이가 $\frac1k$의 상수배 이상인 곳을 넓이 $4^{-k}$인 칸으로 덮으려면 칸이 $\frac{4^k}{k}$의 상수배만큼 필요합니다. $k$로 나눈 것은 $4^k$의 지수를 바꾸지 못하므로 상자 차원은 $2$입니다. 넓이가 $0$으로 갈 수는 있지만, 눈금의 거듭제곱의 빠르기로 가지는 못하는 것입니다.

이 논법은 크기가 같은 칸으로 세는 상자 차원에 맞춘 것입니다. 크기가 제각각인 덮개를 쓰는 하우스도르프 차원에 대해서는 이 항목이 아무것도 말하지 않습니다.

## 증명

:::idea
직사각형 $T_i$의 지시함수의 합 $f$에 대하여 $\int f$는 넓이의 합이고 $\int f^2$은 교집합의 넓이의 합이다. 코시–슈바르츠 부등식이 $f$가 $0$이 아닌 곳의 넓이를 아래에서 누른다.
:::

:::hint
$x \in T_i \cap T_j$이면 $x$의 두 수직 방향의 좌표가 모두 길이 $2\delta$인 구간에 든다. $x$를 그 두 좌표로 보내는 선형사상의 행렬식은 무엇인가?
:::

:::hint
$1 \le n < M$이면 $\dfrac{1}{\min\{n, M - n\}} \le \dfrac1n + \dfrac{1}{M - n}$이다.
:::

:::proof
$\delta = 2^{-k}$으로 두면 $M\delta = 1$이다. "가측 (n)"은 [[jordan-measurable-set|조르당 가측 집합과 부피]], "연산 (n)"은 [[jordan-measurable-set-operations|조르당 가측 집합의 연산]], "선형 (n)"은 [[volume-under-linear-map|선형사상과 부피]], "격자 (n)"은 [[box-dimension-by-grids|격자로 세기]]의 번호이다. $\langle \cdot, \cdot \rangle$은 $\mathbb{R}^2$의 표준내적이다.

**(1).** *직사각형.* $0 \le i < M$인 정수 $i$마다 가정의 $q$를 하나씩 정해 $q_i$라 한다. $i$는 유한 개이므로 이것은 유한 번의 선택이고 [[mathematical-induction|수학적 귀납법]]으로 할 수 있다. $u_i = (\cos\theta_i, \sin\theta_i)$, $w_i = (-\sin\theta_i, \cos\theta_i)$로 쓰고
$$
\begin{aligned}
T_i = \{&q_i + \tau u_i + \sigma w_i : \\
&0 \le \tau \le 1,\ -\delta \le \sigma \le \delta\}
\end{aligned}
$$
로 둔다. $T_i$는 닫힌 상자 $[0, 1] \times [-\delta, \delta]$를 $(\tau, \sigma)$에서의 값이 $q_i + \tau u_i + \sigma w_i$인 아핀 사상으로 옮긴 것이고, 그 선형 부분의 행렬식은 $(\cos\theta_i)^2 + (\sin\theta_i)^2 = 1$이다([[determinant|행렬식]]의 (4)). 가측 (4)와 선형 (4)에 의해 $T_i$는 조르당 가측이고 $\operatorname{vol}(T_i) = 2\delta$이다.

*두 직사각형의 교집합.* $i \ne j$라 하고 $n = |i - j|$로 두자. $1 \le n < M$이다. $T_i \cap T_j$는 조르당 가측이다(연산 (2)). $x$에서의 값이 $(\langle x, w_i \rangle, \langle x, w_j \rangle)$인 선형사상을 $A : \mathbb{R}^2 \to \mathbb{R}^2$라 하자. 그 행렬의 두 행은 $w_i$와 $w_j$이므로 행렬식은
$$
\begin{aligned}
&-\sin\theta_i \cos\theta_j + \sin\theta_j \cos\theta_i \\
&\quad = \sin(\theta_j - \theta_i)
\end{aligned}
$$
이다([[trigonometric-addition-formulas|덧셈정리]]의 (2)). $u_i$와 $w_i$는 서로 수직인 단위벡터이므로, $x = q_i + \tau u_i + \sigma w_i \in T_i$이면 $\langle x, w_i \rangle = \langle q_i, w_i \rangle + \sigma$이다. $j$에서도 같다. 따라서 $A(T_i \cap T_j)$는 두 변의 길이가 $2\delta$인 닫힌 상자에 포함되고, 선형 (3)과 가측 (4), (6)에 의해
$$
|\sin(\theta_j - \theta_i)| \operatorname{vol}(T_i \cap T_j) \le 4\delta^2
$$
이다.

$z = \dfrac{n\pi}{M}$로 두면 $|\sin(\theta_j - \theta_i)| = |\sin z|$이고 $0 < z < \pi$이다. $l = \min\{n, M - n\}$, $z' = \dfrac{l\pi}{M}$로 두면 $z'$은 $z$이거나 $\pi - z$이고 $0 < z' \le \pi / 2 < 2$이다. $\sin(\pi - z) = \sin z$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)와 $\sin(-z) = -\sin z$) $\sin z = \sin z'$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (iv)와 $\pi > 3$([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π의 어림]]의 (3))에 의해 $\sin z' \ge \dfrac{z'}{3} \ge \dfrac{l}{M}$이다. $M\delta = 1$이고 $\dfrac1l \le \dfrac1n + \dfrac{1}{M - n}$이므로
$$
\begin{aligned}
\operatorname{vol}(T_i \cap T_j) &\le \frac{4\delta^2 M}{l} = \frac{4\delta}{l} \\
&\le 4\delta \left( \frac1n + \frac{1}{M - n} \right)
\end{aligned}
$$
이다.

*교집합의 넓이의 합.* $i$를 고정하고 $j \ne i$에 걸쳐 더한다. $j < i$이면 $n = i - j$는 $1, \dots, i$를, $j > i$이면 $n = j - i$는 $1, \dots, M - 1 - i$를 한 번씩 지난다. $j < i$이면 $M - n$은 $M - i, \dots, M - 1$을, $j > i$이면 $M - n$은 $i + 1, \dots, M - 1$을 한 번씩 지난다. 네 범위를 모으면 $1, \dots, M - 1$이 꼭 두 번씩 나오므로
$$
\begin{aligned}
&\sum_{j \ne i} \left( \frac{1}{|i - j|} + \frac{1}{M - |i - j|} \right) \\
&\quad = 2 \sum_{r=1}^{M-1} \frac1r \le 2k
\end{aligned}
$$
이다. 마지막 부등식은 $0 \le e < k$인 정수 $e$마다 $2^e \le r < 2^{e+1}$인 $2^e$개의 $r$에서 $\dfrac1r \le 2^{-e}$이기 때문이다($k = 0$이면 양쪽이 $0$이다). 그러므로
$$
\begin{aligned}
&\sum_{i=0}^{M-1} \sum_{j=0}^{M-1} \operatorname{vol}(T_i \cap T_j) \\
&\quad \le M(2\delta + 4\delta \cdot 2k) = 2 + 8k
\end{aligned}
$$
이다.

*합집합의 넓이.* $U = T_0 \cup \dots \cup T_{M-1}$이라 하자. $U$는 조르당 가측이고(연산 (4)) $\operatorname{vol}(U) \ge \operatorname{vol}(T_0) > 0$이다. $U \subseteq R$인 비퇴화 닫힌 상자 $R$를 잡자(가측 (1)의 (iii)). 지시함수의 합 $f = \sum_{i=0}^{M-1} \chi_{T_i}$를 생각한다. $\chi_{T_i}\chi_{T_j} = \chi_{T_i \cap T_j}$이고 $f$는 $U$ 밖에서 $0$이므로, 모든 실수 $\lambda$에서
$$
\begin{aligned}
0 &\le (f - \lambda\chi_U)^2 \\
&= \sum_{i=0}^{M-1} \sum_{j=0}^{M-1} \chi_{T_i \cap T_j} \\
&\qquad - 2\lambda \sum_{i=0}^{M-1} \chi_{T_i} + \lambda^2 \chi_U
\end{aligned}
$$
이다. 가측 (1)의 (i)에 의해 여기 나오는 지시함수는 모두 $R$에서 리만 적분가능하고 적분은 부피이다. 오른쪽을 $R$에서 적분하면([[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (1), (2)와 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 (2)), $\sum_{i=0}^{M-1} \operatorname{vol}(T_i) = 2M\delta = 2$이므로
$$
\begin{aligned}
0 &\le (2 + 8k) - 4\lambda \\
&\qquad + \lambda^2 \operatorname{vol}(U)
\end{aligned}
$$
이다. $\lambda = \dfrac{2}{\operatorname{vol}(U)}$를 넣으면 $\dfrac{4}{\operatorname{vol}(U)} \le 2 + 8k$이고
$$
\operatorname{vol}(U) \ge \frac{2}{4k + 1}
$$
이다.

*칸의 개수.* $x \in U$이면 어떤 $i$에서 $x = q_i + \tau u_i + \sigma w_i$이고, $y = q_i + \tau u_i \in E$는 $\lVert x - y \rVert = |\sigma| \le \delta$를 만족한다. $y$가 드는 격자 정육면체를 $Q_\delta(m)$이라 하면 $l = 1, 2$에서 $(m_l - 1)\delta \le x_l \le (m_l + 2)\delta$이다. 곧 $U$는 $E$와 만나는 $\mathcal{D}(\delta)$의 원소마다 하나씩 정한, 두 변의 길이가 $3\delta$인 닫힌 상자들로 덮인다. 연산 (4)와 가측 (6)에 의해
$$
\frac{2}{4k + 1} \le \operatorname{vol}(U) \le 9\delta^2\, G(E, \delta)
$$
이고, $\delta^2 = 4^{-k}$이므로 (1)이 나온다.

**(2).** $K$는 콤팩트이므로 유계이고, 선분을 품으므로 공집합이 아니다. [[box-dimension]]의 (2)에 의해 $\overline{\dim}_{\mathrm B} K \le 2$이다. $t < 2$인 실수 $t$를 잡고 $\eta = 2 - t$, $\beta = 2^\eta - 1$로 두면 $\beta > 0$이다. [[bernoulli-inequality|베르누이 부등식]]에 의해 모든 자연수 $k$에서 $2^{k\eta} = (1 + \beta)^k \ge 1 + k\beta$이므로
$$
\begin{aligned}
4k + 1 &\le \left( \frac4\beta + 1 \right)(1 + k\beta) \\
&\le \left( \frac4\beta + 1 \right) 2^{k\eta}
\end{aligned}
$$
이다. $K$는 모든 $k$에서 (1)의 가정을 만족하므로 $c = \dfrac29 \left( \dfrac4\beta + 1 \right)^{-1}$로 두면
$$
\begin{aligned}
G(K, 2^{-k}) &\ge c\,2^{-k\eta} \cdot 4^k \\
&= c\,2^{kt}
\end{aligned}
$$
이다. [[box-dimension]]의 (1)의 (v)와 격자 (4)에 의해 $\underline{\dim}_{\mathrm B} K \ge t$이다. $t$는 $2$보다 작은 아무 실수이므로 $\underline{\dim}_{\mathrm B} K \ge 2$이고, 두 상자 차원이 모두 $2$이다.

**(3).** 베시코비치 집합은 부피가 $0$인 가케야 집합이므로 (2)와 (1)에서 차원과 아래 어림이 나온다. 위 어림을 보인다. $\varepsilon > 0$이라 하자. $K$를 덮는, 부피의 합이 $\varepsilon$보다 작은 유한 개의 닫힌 상자 $B_1, \dots, B_N$이 있다([[set-of-content-zero|부피가 0 인 집합]]의 정의). $B_j$의 두 변의 길이를 $a_j$, $b_j$라 하면, 길이 $a$인 닫힌구간과 만나는 $[m\delta, (m + 1)\delta)$ 꼴의 구간은 많아야 $\dfrac{a}{\delta} + 2$개이므로
$$
\begin{aligned}
&\delta^2 G(K, \delta) \\
&\quad \le \sum_{j=1}^{N} (a_j + 2\delta)(b_j + 2\delta)
\end{aligned}
$$
이다. $\delta = 2^{-k}$이 $0$으로 갈 때 오른쪽은 $\sum_{j=1}^{N} a_j b_j < \varepsilon$으로 수렴하므로, 큰 모든 $k$에서 $4^{-k} G(K, 2^{-k}) < \varepsilon$이다.
:::

## 예시와 반례

:::example[닫힌 원판]
반지름이 $\frac12$인 닫힌 원판은 가케야 집합입니다. 내부가 공집합이 아니므로 상자 차원이 $2$인 것은 [[properties-of-box-dimension|상자 차원의 성질]]의 (7)로도 나옵니다. 이때 만나는 칸의 수는 $4^k$의 상수배이고, (1)의 분모 $4k + 1$은 필요하지 않습니다.
:::

:::counterexample[방향이 유한 개뿐인 집합]
서로 다른 방향의 길이 $1$인 선분을 유한 개만 모은 집합의 상자 차원은 $1$입니다([[box-dimension]]의 (4)의 (iii)과 [[properties-of-box-dimension|상자 차원의 성질]]의 (3)). 이 집합은 $k$가 커지면 (1)의 가정을 만족하지 못합니다. $k$가 클수록 더 많은 방향이 있어야 합니다.
:::

:::example[방향의 일부만 있어도]
$0 \le \theta \le \frac{\pi}{4}$인 모든 방향의 길이 $1$인 선분을 품는 콤팩트 집합도 상자 차원이 $2$입니다. (1)의 증명을 $i \le \frac{M}{4}$인 $i$에만 쓰면 직사각형이 $\frac{M}{4}$개 이상이므로 넓이의 합은 $\frac12$ 이상이고, 교집합의 넓이의 합은 여전히 $2 + 8k$ 이하입니다. 같은 코시–슈바르츠 부등식으로 합집합의 넓이가 $\frac{1}{4(2 + 8k)}$ 이상이 되고, 나머지는 (2)의 증명과 같습니다. 모든 방향이 필요한 것이 아니라 고르게 놓인 방향이 많이 필요합니다.
:::

## 확인 질문

:::check[(1)에서 $k = 0$이면 무엇을 말하는가?]
$M = 1$이고 방향은 $\theta_0 = 0$ 하나입니다. $G(E, 1) \ge \frac29$라는 말이고, $G(E, 1)$은 자연수이므로 $E$가 공집합이 아니라는 것보다 많은 것을 말하지 않습니다.
:::

:::check[선분의 길이가 $1$이 아니라 $L > 0$이면 (2)는 어떻게 되는가?]
그대로 성립합니다. 집합을 $\frac1L$배 하면 길이가 $1$인 선분을 모든 방향으로 품는 집합이 되고, 상자 차원은 상수배로 바뀌지 않습니다([[properties-of-box-dimension|상자 차원의 성질]]의 (6)).
:::

:::check[(1)의 증명에서 두 직사각형 사이의 각을 $|i - j|$만으로 어림하면 왜 안 되는가?]
$|i - j|$가 $M$에 가까우면 두 방향은 $\pi$에 가까운 각을 이루고, 선분으로서는 거의 나란합니다. $i = 0$, $j = M - 1$이면 사이의 각은 $\frac{\pi}{M}$와 같습니다. 그래서 $M - |i - j|$도 함께 써야 합니다.
:::
