---
written_by: Claude
status: reviewed
sources:
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, 소제목 Open stars 의 Lemma 와 Corollary, p. 19 (ivanov.txt:840–857)"
    note: "점의 운반 단체로 그 점이 드는 열린 별을 가리고, 꼭짓점 몇 개의 열린 별이 함께 만나는 것을 그 꼭짓점들이 단체를 이루는 것으로 판정한다. 문제 '한 점이 드는 열린 별의 개수'와 문제 '단체 사상과 열린 별'은 이 판정을 쓴다."
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, The simplicial approximation theorem 의 증명, p. 20 (ivanov.txt:904–909)"
    note: "증명의 끝에서 열린 별의 상이 열린 별에 든다는 것과 열린 별의 교집합으로 꼭짓점 함수가 단체 사상이라는 것을 얻는다. 문제 '단체 사상과 열린 별'의 1은 이 논법을 꼭짓점 함수 하나에 대한 필요충분조건으로 쓴 것이다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "3절 Review of Subdivision, Definition 3.6 뒤의 두 문단, p.6 (quanthom.txt:255–264)"
    note: "메시를 꼭짓점 사이의 거리로 재고 거듭한 무게중심 세분의 메시를 위에서 어림한다. 문제 '메시를 1/2보다 작게 하는 횟수'는 이 강의의 비율로 위의 어림을 하고, 문제 '메시의 아래 어림'은 아래의 어림을 한다."
added: 2026-12-22
---

:::exercise[ℝ³의 네 점의 무게중심과 거리]
$\mathbb{R}^3$의 네 점 $(0, 0, 0)$, $(2, 0, 0)$, $(0, 2, 0)$, $(0, 0, 4)$로 이루어진 집합을 $A$라 하자.
1. $\operatorname{conv} A$의 지름과 $A$의 무게중심 $b_A$를 구하라.
2. $\operatorname{conv} A$의 점 $y$에 대한 $\lVert b_A - y \rVert$의 최댓값을 구하라.
3. 2의 값을 [[diameter-of-a-geometric-simplex|볼록 껍질의 지름과 무게중심]]의 (3)이 주는 상한과 비교하라.
:::

:::solution
**1.** 두 점 사이의 거리의 제곱은 $(0,0,0)$과 $(2,0,0)$, $(0,2,0)$, $(0,0,4)$ 사이에서 $4$, $4$, $16$이고, $(2,0,0)$과 $(0,2,0)$ 사이에서 $8$, $(0,0,4)$와 $(2,0,0)$, $(0,2,0)$ 사이에서 각각 $20$이다. 볼록 껍질의 지름과 무게중심의 (2)에 의해 지름은 $\sqrt{20} = 2\sqrt{5}$이다. 무게중심은
$$
b_A = \tfrac{1}{4}(2, 2, 4) = \bigl(\tfrac{1}{2}, \tfrac{1}{2}, 1\bigr)
$$
이다.

**2.** 볼록 껍질의 지름과 무게중심의 (1)에 의해 $\lVert b_A - y \rVert$는 $A$의 점까지의 거리의 최댓값 이하이고, $A \subseteq \operatorname{conv} A$이므로 그 값은 실제로 나온다. $b_A$에서 네 점까지의 거리의 제곱은 위에 적은 차례로
$$
\begin{aligned}
\tfrac{1}{4} + \tfrac{1}{4} + 1 &= \tfrac{3}{2}, \\
\tfrac{9}{4} + \tfrac{1}{4} + 1 &= \tfrac{7}{2}, \\
\tfrac{1}{4} + \tfrac{9}{4} + 1 &= \tfrac{7}{2}, \\
\tfrac{1}{4} + \tfrac{1}{4} + 9 &= \tfrac{19}{2}
\end{aligned}
$$
이므로 최댓값은 $\sqrt{19/2}$이다.

**3.** $|A| = 4$이므로 (3)의 상한은 $\frac{3}{4} \cdot 2\sqrt{5}$이고, 그 제곱은 $\frac{9}{16} \cdot 20 = \frac{45}{4}$이다. 2의 값의 제곱은 $\frac{19}{2} = \frac{38}{4}$이므로 상한보다 작다.
:::

:::exercise[메시를 1/2보다 작게 하는 횟수]
$K$가 차원이 $d \ge 1$인 단체 복합체라 하자. [[mesh-of-iterated-subdivision|거듭한 세분의 메시]]의 (5)의 어림만 써서 다음에 답하라.
1. $d = 2$일 때, (5)의 오른쪽 식이 $1/2$보다 작은 가장 작은 $N$을 구하라.
2. $d = 3$일 때 같은 물음에 답하라.
3. 모든 $d \ge 1$에서 $K$의 $2(d + 1)$번 세분의 메시가 $1/2$보다 작음을 보여라.
:::

:::solution
(5)의 오른쪽 식이 $1/2$보다 작은 것은 정확히
$$
\Bigl(\frac{d + 1}{d}\Bigr)^{N} > 2\sqrt{2}
$$
일 때이고, 두 쪽이 양수이므로 제곱해 오른쪽을 $8$로 바꾸어 견주어도 된다. 왼쪽은 $N$이 커지면 커진다.

**1.** $(3/2)^2 = 9/4$이고 그 제곱은 $81/16 < 8$이다. $(3/2)^3 = 27/8$이고 그 제곱은 $729/64 > 8$이다($64 \cdot 8 = 512$). 따라서 $N = 3$이다.

**2.** $(4/3)^3 = 64/27$이고 그 제곱은 $4096/729 < 8$이다($729 \cdot 8 = 5832$). $(4/3)^4 = 256/81$이고 그 제곱은 $65536/6561 > 8$이다($6561 \cdot 8 = 52488$). 따라서 $N = 4$이다.

**3.** [[bernoulli-inequality|베르누이 부등식]]에 의해
$$
\begin{aligned}
\Bigl(1 + \frac{1}{d}\Bigr)^{d+1} &\ge 1 + \frac{d + 1}{d} \\
&> 2
\end{aligned}
$$
이다. 양변을 제곱하면 $((d+1)/d)^{2(d+1)} > 4 > 2\sqrt{2}$이므로, $N = 2(d + 1)$에서 (5)의 오른쪽 식은 $1/2$보다 작다.
:::

:::exercise[메시의 아래 어림]
$K$가 차원이 $d \ge 1$인 단체 복합체이고 $N \ge 0$이 정수라 하자.
1. $w, w'$이 $\operatorname{Sd}^N K$의 서로 다른 꼭짓점이고 $s = \{w, w'\} \in \operatorname{Sd}^N K$라 하자. $\{c(\{w\}), c(s)\}$는 $\operatorname{Sd}^{N+1} K$의 단체이고
   $$
   \begin{aligned}
   &\lVert u_{N+1}(c(\{w\})) - u_{N+1}(c(s)) \rVert \\
   &\quad = \tfrac{1}{2} \lVert u_N(w) - u_N(w') \rVert
   \end{aligned}
   $$
   임을 보여라.
2. $K$의 $N$번 세분의 메시는 $\sqrt{2}/2^N$ 이상임을 보여라.
3. $d = 1$이면 $K$의 $N$번 세분의 메시는 정확히 $\sqrt{2}/2^N$임을 보여라.
:::

:::solution
**1.** $\{w\} \subseteq s$이고 $\{w\} \ne s$이므로 $(\{w\}, s)$는 $\operatorname{Sd}^N K$의 깃발이고, $\{c(\{w\}), c(s)\}$는 $\operatorname{Sd}(\operatorname{Sd}^N K) = \operatorname{Sd}^{N+1} K$의 단체이다. [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 $u_{N+1}$의 정의에 의해 $u_{N+1}(c(\{w\})) = u_N(w)$이고 $u_{N+1}(c(s)) = \frac{1}{2} u_N(w) + \frac{1}{2} u_N(w')$이다. 두 점의 차는 $\frac{1}{2}(u_N(w) - u_N(w'))$이므로 식이 성립한다.

**2.** "$\{w, w'\} \in \operatorname{Sd}^N K$이고 $\lVert u_N(w) - u_N(w') \rVert = \sqrt{2}/2^N$인 서로 다른 꼭짓점 $w$, $w'$이 있다"를 $N$에 대한 귀납으로 보인다. $N = 0$이면, $d \ge 1$이므로 $K$에 서로 다른 두 꼭짓점 $v$, $v'$을 품는 단체가 있어 $\{v, v'\} \in K$이고, $u_0(v) - u_0(v') = e_{K,v} - e_{K,v'}$은 좌표 하나가 $1$, 하나가 $-1$이고 나머지가 $0$이므로 그 길이는 $\sqrt{2}$이다. $N$에서 성립하면 1에 의해 $N + 1$에서 성립한다. 두 꼭짓점의 거리가 $0$이 아니므로 새 두 꼭짓점도 서로 다르다. 거듭한 세분의 메시의 (1)에 의해 메시는 이런 거리들의 최댓값이므로 $\sqrt{2}/2^N$ 이상이다.

**3.** $d = 1$이면 거듭한 세분의 메시의 (5)에 의해 메시는 $(1/2)^N \sqrt{2}$ 이하이고, 2에 의해 이 값 이상이다.
:::

:::exercise[한 점이 드는 열린 별의 개수]
$K$가 공집합이 아닌 단체 복합체이고 $d$가 $K$의 차원이라 하자.
1. $X_K$의 모든 점은 많아야 $d + 1$개의 꼭짓점의 열린 별에 들고, 정확히 $d + 1$개의 꼭짓점의 열린 별에 드는 점이 있음을 보여라.
2. $v$, $w$가 $K$의 서로 다른 꼭짓점이라 하자. $\operatorname{st}_K(v) \cap \operatorname{st}_K(w) = \emptyset$인 것은 정확히 $\{v, w\} \notin K$일 때임을 보여라.
3. $N \ge 0$이 정수일 때, $X_K$의 모든 점은 많아야 $d + 1$개의 $w \in V(\operatorname{Sd}^N K)$에 대하여 $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$에 든다는 것을 보여라.
:::

:::solution
**1.** 정의에 의해 $x \in \operatorname{st}_K(v)$인 것은 정확히 $v \in \operatorname{car}_K(x)$일 때이다. 따라서 $x$가 드는 열린 별의 꼭짓점은 정확히 $\operatorname{car}_K(x)$의 원소이고, 그 개수는 $|\operatorname{car}_K(x)|$이다. $\operatorname{car}_K(x) \in K$이므로 이 수는 $d + 1$ 이하이다. $K$에는 원소가 $d + 1$개인 단체 $\sigma$가 있고, [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 (3)의 (iii)에 의해 운반 단체가 $\sigma$인 점이 있다.

**2.** 꼭짓점의 열린 별의 (3)의 (ii)를 $A = \{v, w\}$에 쓰면, $\operatorname{st}_K(v) \cap \operatorname{st}_K(w)$가 공집합이 아닌 것은 정확히 $\{v, w\} \in K$일 때이다.

**3.** [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (2)의 (iii)에 의해 $\beta_K^N$은 전단사이므로, $x \in X_K$에 대하여 $\beta_K^N(y) = x$인 $y$가 하나 있고, $x \in \beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$인 것은 정확히 $y \in \operatorname{st}_{\operatorname{Sd}^N K}(w)$일 때이다. 같은 항목의 (1)의 (ii)에 의해 $\operatorname{Sd}^N K$의 차원도 $d$이므로, $\operatorname{Sd}^N K$와 $y$에 1을 쓰면 된다.
:::

:::exercise[단체 사상과 열린 별]
$K$, $L$이 공집합이 아닌 단체 복합체이고 $f : V(K) \to V(L)$이 함수라 하자.
1. 다음 두 조건이 같은 말임을 보여라.
   - (가) $f$는 $K$에서 $L$로의 단체 사상이다.
   - (나) $A$가 $V(K)$의 공집합이 아닌 부분집합이고 모든 $v \in A$의 $\operatorname{st}_K(v)$에 함께 드는 $X_K$의 점이 있으면, 모든 $w \in f(A)$의 $\operatorname{st}_L(w)$에 함께 드는 $X_L$의 점이 있다.
2. $f$가 단체 사상이고 $w \in V(L)$이면, $X_f$에 의한 $\operatorname{st}_L(w)$의 역상은 $f(v) = w$인 $v \in V(K)$에 대한 $\operatorname{st}_K(v)$ 전체의 합집합임을 보여라.
:::

:::solution
**1.** $A$가 $V(K)$의 공집합이 아닌 부분집합이면 $f(A)$도 $V(L)$의 공집합이 아닌 부분집합이다. [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 (3)의 (ii)에 의해, 모든 $v \in A$의 열린 별에 함께 드는 점이 있는 것은 정확히 $A \in K$일 때이고, 모든 $w \in f(A)$의 열린 별에 함께 드는 점이 있는 것은 정확히 $f(A) \in L$일 때이다. 따라서 (나)는 "$V(K)$의 공집합이 아닌 부분집합 $A$가 $A \in K$이면 $f(A) \in L$이다"라는 말이고, $K$의 단체는 모두 $V(K)$의 공집합이 아닌 부분집합이므로 이것은 (가)이다.

**2.** $x \in X_K$라 하자. [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (2)의 (i)에 의해 $\operatorname{car}_L(X_f(x)) = f(\operatorname{car}_K(x))$이다. 따라서 $X_f(x) \in \operatorname{st}_L(w)$인 것은 정확히 $w \in f(\operatorname{car}_K(x))$일 때, 곧 $f(v) = w$인 $v \in \operatorname{car}_K(x)$가 있을 때이다. $v \in \operatorname{car}_K(x)$는 $x \in \operatorname{st}_K(v)$와 같은 말이므로 결론을 얻는다. $f(v) = w$인 $v$가 없으면 두 집합은 모두 공집합이다.
:::

:::exercise[서로 만나지 않는 두 닫힌집합 떼어 놓기]
$K$가 단체 복합체이고 $A$, $B$가 $X_K$의 부분집합이며 $A \cap B = \emptyset$이라 하자.
1. $A$와 $B$가 $X_K$의 닫힌집합이면 정수 $N_0 \ge 0$이 있어, $N \ge N_0$인 모든 정수 $N$과 모든 $w \in V(\operatorname{Sd}^N K)$에서 집합 $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$가 $A$와 $B$를 함께 만나지 않음을 보여라.
2. $K$가 $\{0, 1\}$ 위의 꽉 찬 단체이고 $A = \{e_{K,0}\}$, $B = X_K - A$이면, 어떤 $N$에서도 1의 결론이 성립하지 않음을 보여라. 1의 가정 가운데 무엇이 깨졌는가?
:::

:::solution
**1.** $A$, $B$가 [[closed-set|닫힌집합]]이므로 $X_K - A$와 $X_K - B$는 열린집합이고, $A \cap B = \emptyset$이므로 두 집합의 합집합은 $X_K$이다. 열린 덮개 $\{X_K - A, X_K - B\}$에 [[small-stars-after-subdivision|거듭 세분하면 열린 별이 덮개의 원소에 든다]]의 (2)를 쓰면, 정수 $N_0 \ge 0$이 있어 $N \ge N_0$이면 모든 $w$에서 $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$가 $X_K - A$나 $X_K - B$에 포함된다. 앞의 경우에는 $A$와 만나지 않고, 뒤의 경우에는 $B$와 만나지 않는다.

**2.** $N \ge 0$이라 하자. 거듭 세분하면 열린 별이 덮개의 원소에 든다의 (1)에 의해 $e_{K,0}$을 품는 $U = \beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$가 있고, $U$는 $X_K$의 열린집합이다. $U$는 $A$와 만난다. 또 $e_{K,0}$을 중심으로 하고 반지름이 $r > 0$인 $X_K$의 어떤 열린 공이 $U$에 포함된다. $0 < t \le 1$이고 $\sqrt{2}\, t < r$인 $t$를 잡으면 $x = (1 - t) e_{K,0} + t e_{K,1}$은 $\lVert x - e_{K,0} \rVert = \sqrt{2}\, t < r$이므로 $U$의 점이고 $x \ne e_{K,0}$이므로 $B$의 점이다. 따라서 $U$는 $B$와도 만난다.

$A$는 닫혀 있고 $A \cap B = \emptyset$이지만 $B$가 닫힌집합이 아니다. 위의 논의는 $e_{K,0}$을 품는 $X_K$의 모든 열린집합이 $B$와 만난다는 것을 보여 주므로, $B$의 여집합 $A$는 열린집합이 아니다.
:::

:::exercise[꼭짓점의 값으로 연속함수 어림하기]
$K$가 공집합이 아닌 단체 복합체이고 $\varphi : X_K \to \mathbb{R}$가 연속함수이며 $\varepsilon > 0$이 실수라 하자. $\mathbb{R}$에는 보통 거리의 위상을 준다.
1. 정수 $N_0 \ge 0$이 있어, $N \ge N_0$인 모든 정수 $N$과 모든 $w \in V(\operatorname{Sd}^N K)$, 그리고 $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$의 모든 두 점 $x$, $x'$에서 $|\varphi(x) - \varphi(x')| < \varepsilon$임을 보여라.
2. $N \ge 0$이 정수일 때 함수 $\psi_N : X_K \to \mathbb{R}$를, $y \in X_{\operatorname{Sd}^N K}$에서
   $$
   \begin{aligned}
   &\psi_N(\beta_K^N(y)) \\
   &\quad = \sum_{w \in V(\operatorname{Sd}^N K)} y[w]\, \varphi(u_N(w))
   \end{aligned}
   $$
   인 것으로 정한다. 이 식이 함수 하나를 정한다는 것과, $w \in V(\operatorname{Sd}^N K)$에서 $\psi_N(u_N(w)) = \varphi(u_N(w))$임을 보여라.
3. 1의 $N_0$에 대하여, $N \ge N_0$이면 모든 $x \in X_K$에서 $|\psi_N(x) - \varphi(x)| < \varepsilon$임을 보여라.
:::

:::solution
**1.** 실수 $r$마다 $J_r = \{t \in \mathbb{R} : |t - r| < \varepsilon/2\}$로 두면 $J_r$는 $\mathbb{R}$의 열린집합이다. $\varphi$가 연속이므로 역상 $\varphi^{-1}(J_r)$는 $X_K$의 열린집합이고, $x \in \varphi^{-1}(J_{\varphi(x)})$이므로 이들은 $X_K$의 열린 덮개를 이룬다. [[small-stars-after-subdivision|거듭 세분하면 열린 별이 덮개의 원소에 든다]]의 (2)에 의해 정수 $N_0 \ge 0$이 있어, $N \ge N_0$이면 $w$마다 $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w)) \subseteq \varphi^{-1}(J_r)$인 $r$가 있다. $x$, $x'$이 왼쪽 집합의 점이면
$$
\begin{aligned}
&|\varphi(x) - \varphi(x')| \\
&\quad \le |\varphi(x) - r| + |r - \varphi(x')| \\
&\quad < \varepsilon/2 + \varepsilon/2 = \varepsilon
\end{aligned}
$$
이다.

**2.** [[iterated-barycentric-subdivision|거듭한 무게중심 세분]]의 (2)의 (iii)에 의해 $\beta_K^N$은 $X_{\operatorname{Sd}^N K}$에서 $X_K$로의 전단사이므로 $x \in X_K$마다 $\beta_K^N(y) = x$인 $y$가 정확히 하나 있고, 식은 $\psi_N(x)$를 하나로 정한다. 같은 항목의 (2)의 (iv)에 의해 $u_N(w) = \beta_K^N(e_{\operatorname{Sd}^N K, w})$이다. $y = e_{\operatorname{Sd}^N K, w}$는 $w$의 자리의 좌표가 $1$이고 다른 좌표가 $0$이므로 $\psi_N(u_N(w)) = \varphi(u_N(w))$이다.

**3.** $N \ge N_0$, $x \in X_K$, $\beta_K^N(y) = x$라 하자. $y$의 좌표는 모두 $0$ 이상이고 합이 $1$이며, $V(\operatorname{Sd}^N K)$의 원소의 자리가 아닌 좌표는 $0$이다. 따라서
$$
\begin{aligned}
&\psi_N(x) - \varphi(x) \\
&= \sum_{w \in V(\operatorname{Sd}^N K)} y[w] \\
&\qquad \cdot \bigl(\varphi(u_N(w)) - \varphi(x)\bigr)
\end{aligned}
$$
이다. $y[w] > 0$이면 $y \in \operatorname{st}_{\operatorname{Sd}^N K}(w)$이고, [[open-star-of-a-vertex|꼭짓점의 열린 별]]의 (1)의 (ii)에 의해 $e_{\operatorname{Sd}^N K, w}$도 이 열린 별의 점이므로, $x$와 $u_N(w)$는 둘 다 $\beta_K^N(\operatorname{st}_{\operatorname{Sd}^N K}(w))$의 점이다. 1에 의해 그런 $w$에서 $|\varphi(u_N(w)) - \varphi(x)| < \varepsilon$이다. $y[w] = 0$인 항은 $0$이다. 그러므로
$$
\begin{aligned}
&|\psi_N(x) - \varphi(x)| \\
&\le \sum_{w \in V(\operatorname{Sd}^N K)} y[w] \\
&\qquad \cdot |\varphi(u_N(w)) - \varphi(x)|
\end{aligned}
$$
이고, $y[w] > 0$인 $w$가 적어도 하나 있고 $y[w]$의 합이 $1$이므로 오른쪽은 $\varepsilon$보다 작다.
:::
