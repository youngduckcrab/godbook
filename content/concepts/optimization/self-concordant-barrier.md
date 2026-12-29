---
title: 자기일치 장벽
title_en: Self-Concordant Barriers
aliases: [자기일치 장벽, 해석적 중심, self-concordant barrier, barrier parameter, analytic center]
kind: definition
field: optimization
msc: ["90C51", "52A41"]
level: undergrad
summary: 닫힌 볼록집합의 내부에서 정의된 비퇴화 자기일치 함수 가운데, 그래디언트의 크기가 국소 노름에 견주어 √ν 를 넘지 않는 것을 ν-자기일치 장벽이라 한다. 이때 어느 방향으로 집합의 끝까지 가도 접평면은 ν 넘게 오르지 않고, ν 는 1 이상이다. 부등식 m 개의 로그 장벽은 m-자기일치 장벽이고, 유계인 집합에서는 장벽의 최소점이 정확히 하나 있다.
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, convex-set, interior-and-closure, first-order-optimality-and-normal-cone, self-concordant-function, newton-decrement-and-quadratic-convergence, linear-independence, matrix, linear-combination-and-span, minimizers-of-closed-convex-functions, hessian-matrix, cauchy-schwarz-inequality, growth-of-self-concordant-functions]
sources:
  - ref: bubeck-convex-optimization
    loc: "5.3.4 ν-self-concordant barriers, (5.9) p.324, Definition 5.3 과 그 앞뒤 문단 p.325; 5.3.1 The barrier method p.320; 5.3.6 IPMs for LPs and SDPs p.328"
    checked: original
    note: "Definition 5.3 은 standard self-concordant 함수 가운데 exp(−F/ν) 가 오목한 것을 ν-self-concordant barrier 라 하고, 그 조건을 (5.9)의 헤세 행렬의 부등식과 같은 말로 적는다. 이 항목의 조건은 (5.9)를 벡터를 넣어 쓴 것이다. 자기일치는 두 점의 국소 노름을 비교하는 정의이고, 비퇴화를 정의에 넣었다. p.325 첫머리는 (5.9)에서 그래디언트의 쌍대 국소 노름이 √ν 이하라는 것을 끌어낸다. (1)의 (ii)의 꼴이다. Definition 5.3 아래 문단은 −log x 가 1-self-concordant barrier 라고 적고, 5.3.6 은 Rⁿ₊ 에서 음의 로그의 합이 n-self-concordant barrier 라고 증명 없이 적는다. (3)의 경우들이다. (4)의 최소점은 p.320 에서 analytical center 라 부르는 점이다."
  - ref: chewi-lectures-on-optimization
    loc: "13.2 Following the central path, analytical center 를 정하는 문장과 Definition 13.9 p.134, 13.3 Barrier calculus and applications, Example 13.10 pp.134–135, Proposition 13.11, 13.12 p.135, Example 13.14 p.136, 13.4 Convergence analysis, Lemma 13.15 와 증명 p.137"
    checked: original
    note: "Definition 13.9 는 그래디언트의 쌍대 국소 노름이 √ν 이하라는 조건이고 (1)의 (ii)의 꼴이다. 이 항목이 정의로 삼은 부등식은 Lemma 13.15 의 1 이다. (1)의 (i)은 Lemma 13.15 의 2 이고, 출처는 정의역의 두 점에 대하여 적는다. 이 항목은 집합의 경계의 점까지 넣는다. (2)의 (ii), (iii)은 Proposition 13.11 의 1 과 3 에 대응하며 출처는 증명하지 않는다. (3)은 Example 13.10 과 Example 13.14 의 1 이고, (4)의 최소점은 13.2 에서 analytical center 라 부르는 점이다. 다면체에서 매개변수가 얼마나 작을 수 있는지는 Proposition 13.12 가 다룬다. d 차원 정육면체에서는 매개변수가 d 이상이라고 적고 증명은 다른 책을 가리킨다. 확인 질문 '상자의 장벽'의 로그 장벽의 매개변수는 2n 이다. (1)의 (iii)과 (2)의 (i)은 이 항목에서 증명을 새로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. $K \subseteq \mathbb{R}^n$은 닫힌 [[convex-set|볼록집합]]이고 그 [[interior-and-closure|내부]] $\operatorname{Int} K$는 공집합이 아니다. $\operatorname{Int} K$는 열린 볼록집합이다(아래 증명). $\operatorname{grad}$는 [[first-order-optimality-and-normal-cone|그래디언트]], 비퇴화 자기일치 함수와 국소 노름 $\lVert \cdot \rVert_x$는 [[self-concordant-function|자기일치 함수]]의 것이다.

**자기일치 장벽.** $\nu$가 실수이고 $F : \operatorname{Int} K \to \mathbb{R}$라 하자. $F$가 **$K$의 $\nu$-자기일치 장벽**($\nu$-self-concordant barrier)인 것은 정확히, $F$가 비퇴화 자기일치 함수이고 모든 $x \in \operatorname{Int} K$와 $h \in \mathbb{R}^n$에서
$$
\langle \operatorname{grad} F(x), h \rangle^2 \le \nu\lVert h \rVert_x^2
$$
일 때이다. $\mathbb{R}$의 부분집합과 그 위의 함수에는 $x$를 $xe_1 \in \mathbb{R}^1$로 바꾸어 이 말을 쓴다.

다음이 성립한다. $F$는 $K$의 $\nu$-자기일치 장벽이다.

1. (매개변수 $\nu$)
   - (i) 모든 $x \in \operatorname{Int} K$와 $y \in K$에서 $\langle \operatorname{grad} F(x), y - x \rangle \le \nu$이다.
   - (ii) $\nu \ge 0$이고 모든 $x \in \operatorname{Int} K$에서 [[newton-decrement-and-quadratic-convergence|뉴턴 감소량]]은 $\operatorname{dec}_F(x) \le \sqrt{\nu}$이다. 거꾸로 $G : \operatorname{Int} K \to \mathbb{R}$가 비퇴화 자기일치 함수이고 $\nu \ge 0$이며 모든 $x$에서 $\operatorname{dec}_G(x) \le \sqrt{\nu}$이면 $G$는 $K$의 $\nu$-자기일치 장벽이다.
   - (iii) $K \ne \mathbb{R}^n$이고 $\nu \ge 1$이다.
2. (연산)
   - (i) $c \ge 1$이면 $cF$는 $K$의 $c\nu$-자기일치 장벽이다.
   - (ii) $K_2 \subseteq \mathbb{R}^n$이 닫힌 볼록집합이고 $F_2$이 $K_2$의 $\nu_2$-자기일치 장벽이며 $\operatorname{Int} K \cap \operatorname{Int} K_2 \ne \emptyset$이면, $\operatorname{Int}(K \cap K_2) = \operatorname{Int} K \cap \operatorname{Int} K_2$이고 여기에서 $F + F_2$은 $K \cap K_2$의 $(\nu + \nu_2)$-자기일치 장벽이다.
   - (iii) $k$가 자연수이고 $A$가 열들이 [[linear-independence|일차독립]]인 $n \times k$ [[matrix|행렬]], $b \in \mathbb{R}^n$이며 $Aw_0 + b \in \operatorname{Int} K$인 $w_0 \in \mathbb{R}^k$가 있다고 하자. $K_A = \{w \in \mathbb{R}^k : Aw + b \in K\}$는 닫힌 볼록집합이고 $\operatorname{Int} K_A = \{w \in \mathbb{R}^k : Aw + b \in \operatorname{Int} K\}$이며, 여기에서 $w$에서의 값이 $F(Aw + b)$인 함수는 $K_A$의 $\nu$-자기일치 장벽이다.
3. (로그)
   - (i) $\{x \in \mathbb{R} : x > 0\}$에서 $-\ln x$는 $\{x \in \mathbb{R} : x \ge 0\}$의 $1$-자기일치 장벽이다.
   - (ii) $m$이 자연수이고 $A$가 $i$번째 행이 $r_i$인 $m \times n$ 행렬, $b \in \mathbb{R}^m$이며 모든 $i$에서 $\langle r_i, x \rangle < b_i$인 $x$가 있고 $r_1, \dots, r_m$이 $\mathbb{R}^n$을 [[linear-combination-and-span|생성]]한다고 하자. 부등식계 $Ax \le b$의 로그 장벽은 $\{x \in \mathbb{R}^n : Ax \le b\}$의 $m$-자기일치 장벽이다.
4. (해석적 중심) $K$가 유계이면 $F$는 [[minimizers-of-closed-convex-functions|최소점]]을 정확히 하나 갖는다. 이 점을 $F$의 **해석적 중심**(analytic center)이라 한다. 같은 $K$에서도 $F$에 따라 달라진다.
:::

:::english
Let $n$ be a natural number and give $\mathbb{R}^n$ the standard inner product $\langle \cdot, \cdot \rangle$, the norm and the Euclidean metric. Let $K \subseteq \mathbb{R}^n$ be a closed convex set whose interior $\operatorname{Int} K$ is nonempty. $\operatorname{Int} K$ is an open convex set. The gradient, nondegenerate self-concordant functions and local norms $\lVert \cdot \rVert_x$ are as defined earlier.

**Self-concordant barriers.** Let $\nu$ be a real number and $F : \operatorname{Int} K \to \mathbb{R}$. $F$ is a **$\nu$-self-concordant barrier** of $K$ if and only if $F$ is a nondegenerate self-concordant function and
$$
\langle \operatorname{grad} F(x), h \rangle^2 \le \nu\lVert h \rVert_x^2
$$
for all $x \in \operatorname{Int} K$ and $h \in \mathbb{R}^n$. For subsets of $\mathbb{R}$ and functions on them we use these words after replacing $x$ by $xe_1 \in \mathbb{R}^1$.

The following hold. $F$ is a $\nu$-self-concordant barrier of $K$.

1. (The parameter $\nu$)
   - (i) $\langle \operatorname{grad} F(x), y - x \rangle \le \nu$ for all $x \in \operatorname{Int} K$ and $y \in K$.
   - (ii) $\nu \ge 0$, and the Newton decrement satisfies $\operatorname{dec}_F(x) \le \sqrt{\nu}$ for all $x \in \operatorname{Int} K$. Conversely, if $G : \operatorname{Int} K \to \mathbb{R}$ is a nondegenerate self-concordant function, $\nu \ge 0$ and $\operatorname{dec}_G(x) \le \sqrt{\nu}$ for all $x$, then $G$ is a $\nu$-self-concordant barrier of $K$.
   - (iii) $K \ne \mathbb{R}^n$ and $\nu \ge 1$.
2. (Operations)
   - (i) If $c \ge 1$, then $cF$ is a $c\nu$-self-concordant barrier of $K$.
   - (ii) If $K_2 \subseteq \mathbb{R}^n$ is a closed convex set, $F_2$ is a $\nu_2$-self-concordant barrier of $K_2$ and $\operatorname{Int} K \cap \operatorname{Int} K_2 \ne \emptyset$, then $\operatorname{Int}(K \cap K_2) = \operatorname{Int} K \cap \operatorname{Int} K_2$, and on this set $F + F_2$ is a $(\nu + \nu_2)$-self-concordant barrier of $K \cap K_2$.
   - (iii) Let $k$ be a natural number, $A$ an $n \times k$ matrix with linearly independent columns, $b \in \mathbb{R}^n$, and suppose there is $w_0 \in \mathbb{R}^k$ with $Aw_0 + b \in \operatorname{Int} K$. Then $K_A = \{w \in \mathbb{R}^k : Aw + b \in K\}$ is a closed convex set, $\operatorname{Int} K_A = \{w \in \mathbb{R}^k : Aw + b \in \operatorname{Int} K\}$, and on this set the function with value $F(Aw + b)$ at $w$ is a $\nu$-self-concordant barrier of $K_A$.
3. (Logarithms)
   - (i) On $\{x \in \mathbb{R} : x > 0\}$ the function $-\ln x$ is a $1$-self-concordant barrier of $\{x \in \mathbb{R} : x \ge 0\}$.
   - (ii) Let $m$ be a natural number, $A$ an $m \times n$ matrix with $i$-th row $r_i$, $b \in \mathbb{R}^m$, and suppose that there is $x$ with $\langle r_i, x \rangle < b_i$ for all $i$ and that $r_1, \dots, r_m$ span $\mathbb{R}^n$. Then the logarithmic barrier of the system $Ax \le b$ is an $m$-self-concordant barrier of $\{x \in \mathbb{R}^n : Ax \le b\}$.
4. (Analytic center) If $K$ is bounded, then $F$ has exactly one minimizer. This point is called the **analytic center** of $F$. For the same $K$ it depends on $F$.
:::

## 직관

자기일치 함수는 휘어짐이 천천히 바뀌는 함수였습니다. 장벽에는 조건이 하나 더 붙습니다. 기울기가 휘어짐에 비해 너무 크지 않아야 합니다. 국소 노름으로 재어 한 칸 움직일 때 함수값이 처음에 바뀌는 빠르기가 $\sqrt{\nu}$ 이하라는 뜻입니다.

이 조건이 왜 쓸모 있는지는 (1)의 (i)이 보여 줍니다. 안쪽의 점 $x$에서 접평면을 그리고 집합의 아무 점 $y$까지 걸어가 봅시다. 접평면이 오르는 높이는 $\nu$를 넘지 않습니다. 집합이 아무리 넓고 $y$가 아무리 멀어도 그렇습니다. 기울기가 $a$인 방향에서는 휘어짐이 적어도 $a^2/\nu$이므로 기울기가 점점 빨리 커집니다. 그래서 매개변수가 $\nu/a$만큼 늘기 전에 집합이 끝나야 합니다.

수 $\nu$는 장벽을 지나는 비용입니다. 부등식 하나의 음의 로그는 $\nu = 1$이고, 더하면 $\nu$도 더해집니다. 부등식 $m$개로 적은 다면체의 로그 장벽은 $\nu = m$입니다. (1)의 (iii)은 이 비용을 $1$보다 싸게 할 수 없다고 말합니다. 벽이 하나라도 있으면 음의 로그만큼은 치러야 합니다.

집합이 유계이면 장벽은 벽마다 높아지는 그릇이고, 바닥이 하나 있습니다. 모든 벽에서 적당히 떨어진 이 점이 해석적 중심입니다. "적당히"의 뜻은 집합이 아니라 함수가 정합니다. 부등식을 어떻게 적었느냐에 따라 중심이 옮겨 갑니다.

## 성질의 증명

:::proof
"자기일치 (n)"은 자기일치 함수의, "감소량 (n)"은 [[newton-decrement-and-quadratic-convergence|뉴턴 감소량과 이차 수렴]]의 번호이다.

**내부로 당기기.** $x \in \operatorname{Int} K$, $y \in K$, $0 < s \le 1$이면 $y_s = (1 - s)y + sx \in \operatorname{Int} K$이다. $B(x, \rho) \subseteq K$인 양수 $\rho$를 잡자. $\lVert z - y_s \rVert < s\rho$이면 $u = x + s^{-1}(z - y_s)$는 $B(x, \rho)$의 점이고 $z = (1 - s)y + su \in K$이다. 곧 $B(y_s, s\rho) \subseteq K$이다. $y \in \operatorname{Int} K$로 두면($s = 0$이면 $y_s = y$이다) $\operatorname{Int} K$가 볼록이라는 것도 나온다.

**(1)의 (i).** 비퇴화이므로 $h \ne 0_{\mathbb{R}^n}$이면 $\lVert h \rVert_x > 0$이고, 정의의 부등식의 왼쪽이 $0$ 이상이므로 $\nu \ge 0$이다. 먼저 $y \in \operatorname{Int} K$라 하자. $\varphi(t) = F(x + t(y - x))$ $(0 \le t \le 1)$로 두면 [[hessian-matrix|헤세 행렬]]의 (4)에 의해 $\varphi'(t) = \langle \operatorname{grad} F(x + t(y - x)), y - x \rangle$이고 $\varphi''(t)$는 $x + t(y - x)$에서 잰 $y - x$의 국소 노름의 제곱이다. 따라서 $\varphi''(t) \ge 0$이고
$$
\varphi'(t)^2 \le \nu\varphi''(t)
$$
이다. $a = \varphi'(0)$이 $0$ 이하이면 $a \le \nu$이다. $a > 0$이면 $\varphi'$은 단조증가이므로 $\varphi'(t) \ge a > 0$이고, 부등식에서 $\nu > 0$이다. $\psi(t) = \varphi'(t)^{-1} + \nu^{-1}t$의 도함수는
$$
\psi'(t) = -\frac{\varphi''(t)}{\varphi'(t)^2} + \frac{1}{\nu} \le 0
$$
이므로 $\psi(1) \le \psi(0)$, 곧 $\varphi'(1)^{-1} + \nu^{-1} \le a^{-1}$이다. $\varphi'(1)^{-1} > 0$이므로 $\nu^{-1} < a^{-1}$이고 $a < \nu$이다.

이제 $y \in K$라 하자. $0 < s < 1$이면 $y_s = (1 - s)y + sx \in \operatorname{Int} K$이고 $y_s - x = (1 - s)(y - x)$이므로, 앞의 결과에서
$$
(1 - s)\langle \operatorname{grad} F(x), y - x \rangle \le \nu
$$
이다. $s$는 $0$에 얼마든지 가깝게 잡을 수 있으므로 $\langle \operatorname{grad} F(x), y - x \rangle \le \nu$이다.

**(1)의 (ii).** $\nu \ge 0$은 보였다. 감소량 (1)의 (ii)에 의해 $\operatorname{dec}_F(x)$는 $\lVert h \rVert_x \le 1$인 $h$에 대한 $\langle \operatorname{grad} F(x), h \rangle$의 최댓값이므로 $\sqrt{\nu}$ 이하이다. 거꾸로의 방향은 $|\langle \operatorname{grad} G(x), h \rangle| \le \operatorname{dec}_G(x)\lVert h \rVert_x$를 제곱하면 된다.

**(1)의 (iii).** $K = \mathbb{R}^n$이라 하자. 모든 $x$와 양수 $\tau$에서 (i)을 $y = x + \tau\operatorname{grad} F(x)$에 쓰면 $\tau\lVert \operatorname{grad} F(x) \rVert^2 \le \nu$이다. $\tau$는 얼마든지 크므로 $\operatorname{grad} F(x) = 0_{\mathbb{R}^n}$이다. 그래디언트가 모든 점에서 영벡터이면 헤세 행렬이 영행렬이므로 $F$가 비퇴화라는 것에 어긋난다. 따라서 $K \ne \mathbb{R}^n$이다.

$z \in \operatorname{Int} K$와 $w \in \mathbb{R}^n$, $w \notin K$를 잡고 $p_t = z + t(w - z)$로 쓰자. $\{t \in [0, 1] : p_t \in \operatorname{Int} K\}$는 $0$을 품고 $1$을 품지 않는 볼록집합이다. 그 상한을 $T$라 하면, $\operatorname{Int} K$가 열린집합이므로 $T > 0$이고 $p_T \notin \operatorname{Int} K$이다. $0 \le t < T$이면 $p_t \in \operatorname{Int} K$이고, $K$가 닫힌집합이므로 $p_T \in K$이다. $\varphi(t) = F(p_t)$ $(0 \le t < T)$라 하자.

$p_t + (T - t)(w - z) = p_T$는 $F$의 정의역에 없으므로 자기일치 함수의 정의의 (a)에 의해 $(T - t)\lVert w - z \rVert_{p_t} \ge 1$이고, 따라서 $\varphi''(t) \ge (T - t)^{-2}$이다. $\varphi'(t) - (T - t)^{-1}$의 도함수가 $0$ 이상이므로
$$
\varphi'(t) \ge \varphi'(0) - \frac{1}{T} + \frac{1}{T - t}
$$
이다. 한편 (i)을 $x = p_t$, $y = p_T$에 쓰면 $(T - t)\varphi'(t) \le \nu$이다. 둘을 합하면 $0 \le t < T$인 모든 $t$에서
$$
(T - t)\left(\varphi'(0) - \frac{1}{T}\right) + 1 \le \nu
$$
이다. $T - t$는 얼마든지 작은 양수일 수 있으므로 $1 \le \nu$이다.

**(2)의 (i).** 자기일치 (4)의 (i), (iv)에 의해 $cF$는 비퇴화 자기일치 함수이고 국소 노름의 제곱은 $c$배이다. 따라서
$$
\begin{aligned}
&\langle c\operatorname{grad} F(x), h \rangle^2 \\
&\quad \le c^2\nu\lVert h \rVert_{F,x}^2 = c\nu\lVert h \rVert_{cF,x}^2
\end{aligned}
$$
이다.

**(2)의 (ii).** $\operatorname{Int} K \cap \operatorname{Int} K_2$은 $K \cap K_2$에 포함되는 열린집합이므로 내부와 폐포의 (2)에 의해 $\operatorname{Int}(K \cap K_2)$에 포함되고, 거꾸로의 포함은 그 항목의 (4)이다. 자기일치 (4)의 (ii), (iv)에 의해 $F + F_2$은 비퇴화 자기일치 함수이다. $\alpha = \lVert h \rVert_{F,x}$, $\alpha_2 = \lVert h \rVert_{F_2,x}$로 쓰면 $\lVert h \rVert_{F+F_2,x}^2 = \alpha^2 + \alpha_2^2$이고, $\mathbb{R}^2$의 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&\langle \operatorname{grad} F(x) + \operatorname{grad} F_2(x), h \rangle^2 \\
&\quad \le (\sqrt{\nu}\,\alpha + \sqrt{\nu_2}\,\alpha_2)^2 \\
&\quad \le (\nu + \nu_2)(\alpha^2 + \alpha_2^2)
\end{aligned}
$$
이다.

**(2)의 (iii).** $w$에서의 값이 $Aw + b$인 사상은 연속이고 볼록 결합을 보존하므로, $K_A$는 닫힌 볼록집합이고 $E = \{w : Aw + b \in \operatorname{Int} K\}$는 $K_A$에 포함되는 열린집합이다. 따라서 $E \subseteq \operatorname{Int} K_A$이다. $w \in \operatorname{Int} K_A$이면 $w' = w + \varepsilon(w - w_0) \in K_A$인 양수 $\varepsilon$이 있다. $s = \varepsilon(1 + \varepsilon)^{-1}$로 두면 $w = (1 - s)w' + sw_0$이므로 $Aw + b = (1 - s)(Aw' + b) + s(Aw_0 + b)$이고, 내부로 당기기에 의해 $w \in E$이다. 자기일치 (4)의 (iii), (iv)에 의해 $E$에서 $G(w) = F(Aw + b)$는 비퇴화 자기일치 함수이고 $\lVert v \rVert_{G,w} = \lVert Av \rVert_{F,Aw+b}$이다. 일계 최적성 조건과 법선 뿔의 (1)의 (iii)에 의해 $\langle \operatorname{grad} G(w), v \rangle = \langle \operatorname{grad} F(Aw + b), Av \rangle$이므로 부등식이 옮겨진다.

**(3)의 (i).** 자기일치 (3)의 (i)에 의해 비퇴화 자기일치 함수이고, 도함수가 $-x^{-1}$이므로 $(-x^{-1}v)^2 = v^2x^{-2} = \lVert v \rVert_x^2$이다. $\{x : x \ge 0\}$의 내부는 $\{x : x > 0\}$이다.

**(3)의 (ii).** 자기일치 (5)에 의해 로그 장벽은 주어진 집합의 내부에서 정의된 비퇴화 자기일치 함수이다. $\sigma_i = \langle r_i, h \rangle s_i(x)^{-1}$로 쓰면 그래디언트와 국소 노름의 식과 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
\langle \operatorname{grad} F(x), h \rangle^2 &= (\sigma_1 + \cdots + \sigma_m)^2 \\
&\le m(\sigma_1^2 + \cdots + \sigma_m^2) \\
&= m\lVert h \rVert_x^2
\end{aligned}
$$
이다.

**(4).** [[growth-of-self-concordant-functions|자기일치 함수의 어림]]의 (4)에 의해 $F$는 닫힌 볼록함수이고 정의역 $\operatorname{Int} K$는 공집합이 아니고 유계이므로, 닫힌 볼록함수의 최소점의 (1)에 의해 최소점이 있다. 감소량 (3)에 의해 하나뿐이다. $F$에 따라 달라지는 예는 아래에 있다.
:::

## 예시와 반례

:::example[같은 구간의 두 중심]
$[0, 1]$을 $-x \le 0$, $x \le 1$로 적으면 로그 장벽은 $-\ln x - \ln(1 - x)$이고 $\nu = 2$, 해석적 중심은 $1/2$입니다. 둘째 부등식을 두 번 적으면 로그 장벽은 $-\ln x - 2\ln(1 - x)$이고 $\nu = 3$입니다. 도함수 $-1/x + 2/(1 - x)$가 $0$인 점은 $1/3$입니다. 오른쪽 벽을 두 겹으로 세우니 중심이 왼쪽으로 밀렸습니다.
:::

:::example[접평면이 오르는 높이]
$[0, 1]$의 $F(x) = -\ln x - \ln(1 - x)$에서 $x$가 $1$에 가까우면 $F'(x) = -1/x + 1/(1 - x)$는 매우 큽니다. 그러나 남은 거리가 $1 - x$이므로 $F'(x)(1 - x) = 2 - 1/x$이고, 이것은 $1$보다 작습니다. (1)의 (i)이 말하는 $\nu = 2$ 이하입니다.
:::

:::counterexample[벽이 없는 자기일치 함수]
$\mathbb{R}$에서 $f(x) = \tfrac{1}{2}x^2$은 비퇴화 자기일치 함수이지만, 감소량이 $|x|$여서 어떤 $\nu$로도 자기일치 장벽이 아닙니다. (1)의 (iii)과 맞습니다. 정의역에 벽이 있어도 장벽이 아닐 수 있습니다. $x > 0$에서 $x - \ln x$의 감소량은 $|1 - x|$이고, 이 수는 위로 유계가 아닙니다.
:::

## 확인 질문

:::check[상자의 장벽]
$\mathbb{R}^n$의 상자 $\{x : \text{모든 } i \text{에서 } 0 \le x_i \le 1\}$의 로그 장벽은 어떤 $\nu$의 자기일치 장벽입니까? 해석적 중심은 어디입니까?

---

부등식이 $2n$개이므로 (3)의 (ii)에 의해 $\nu = 2n$입니다. 로그 장벽은 좌표마다 $-\ln x_i - \ln(1 - x_i)$를 더한 것이고 각 항은 $x_i = 1/2$에서 가장 작으므로, 중심은 모든 좌표가 $1/2$인 점입니다.
:::

:::check[더 큰 수로 바꾸기]
$F$가 $\nu$-자기일치 장벽이고 $\nu < \mu$이면 $F$는 $\mu$-자기일치 장벽입니까?

---

그렇습니다. $\nu\lVert h \rVert_x^2 \le \mu\lVert h \rVert_x^2$이므로 정의의 부등식이 그대로 성립합니다. $\nu$는 $F$가 정하는 하나의 수가 아니라 부등식을 만족하는 상수입니다. 작을수록 많은 것을 말해 줍니다.
:::
