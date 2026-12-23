---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[ℚ(i) 에서 켤레의 곱을 펼치기]
$F = \iota(\mathbb{Q})$, $E = F(i)$이고 $G = \operatorname{Aut}(E/F)$라 하자. $G$의 원소는 항등함수 $i_E$와, $i$를 $-i$로 보내는 $\sigma$이다. 합 $S = \exp(1) + i\exp(i)$를 생각한다.

1. [[conjugate-product-of-exponential-sums|지수함수의 값의 합의 켤레들의 곱]]의 (2)의 왼쪽을 이 합에서 쓰고, 지수가 같은 항을 모아 $\sum_{x \in T} b(x)\exp(x)$ 꼴로 펼쳐라. $T$와 $b$를 구하라.
2. $b$가 $G$와 함께 움직인다는 것을 직접 확인하고 $\prod_{x \in T} b(x)$를 구하라.
3. 1의 값을 $e$와 $\sin 1$로 나타내라.
:::

:::solution
**1.** $\alpha_1 = 1$, $a_1 = 1$, $\alpha_2 = i$, $a_2 = i$이다. $\sigma(1) = 1$, $\sigma(i) = -i$이므로 왼쪽은
$$
\begin{aligned}
&\bigl(\exp(1) + i\exp(i)\bigr) \\
&\quad \cdot \bigl(\exp(1) - i\exp(-i)\bigr) \\
&= \exp(2) - i\exp(1 - i) \\
&\quad + i\exp(1 + i) + \exp(0)
\end{aligned}
$$
이다. 마지막 항의 계수는 $i \cdot (-i) = 1$이다. 네 지수가 서로 다르므로 모을 항이 없고
$$
\begin{gathered}
T = \{2,\ 1 + i,\ 1 - i,\ 0\}, \\
b(2) = 1, \quad b(1 + i) = i, \\
b(1 - i) = -i, \quad b(0) = 1
\end{gathered}
$$
이다.

**2.** $i_E$에서는 확인할 것이 없다. $\sigma$는 $2$와 $0$을 그대로 두고 $1 + i$와 $1 - i$를 맞바꾸므로 $T$의 원소를 $T$의 원소로 보낸다. 또
$$
\begin{aligned}
b(\sigma(2)) &= 1 = \sigma(b(2)), \\
b(\sigma(1 + i)) &= -i = \sigma(b(1 + i)), \\
b(\sigma(1 - i)) &= i = \sigma(b(1 - i)), \\
b(\sigma(0)) &= 1 = \sigma(b(0))
\end{aligned}
$$
이다. 네 값의 곱은 $1 \cdot i \cdot (-i) \cdot 1 = 1$이다. 같은 항목의 (1)의 (ii)가 말하는 대로 $0$이 아닌 정수이다.

**3.** $w = i\exp(1 + i)$로 두면 [[complex-exponential-function|복소 지수함수]]의 (4)에 의해 $\overline{w} = -i\exp(1 - i)$이므로 가운데 두 항의 합은 $2\operatorname{Re} w$이다. [[cosine-and-sine|코사인과 사인]]의 (5)에 의해 $\exp(1 + i) = e(\cos 1 + i\sin 1)$이고, $\operatorname{Re} w = -e\sin 1$이다. 따라서 값은
$$
e^2 - 2e\sin 1 + 1 = 3.814\cdots
$$
이다.
:::

:::exercise[T = {i, −i} 와 p = 2 의 에르미트 합]
$E = \iota(\mathbb{Q})(i)$, $T = \{i, -i\}$, $b(i) = b(-i) = 1$, $l = 1$, $p = 2$로 두고 [[integer-from-hermite-sums|에르미트 합들의 곱에서 나오는 정수]]의 기호를 쓴다.

1. $f_i$를 전개하고 $\mathsf{H}(f_i; i)$, $\mathsf{H}(f_i; -i)$, $J_i$를 구하라.
2. $J_{-i}$와 (3)의 $m$을 구하고, $D_i$, $D_{-i}$, $B$, $D$를 구해 (1)과 (3)의 꼴을 확인하라.
3. 이 $p$에서 (4)를 쓸 수 있는가?
:::

:::solution
$b$는 상수 $1$이고, $E$의 자기동형은 $i$를 $i$나 $-i$로 보내므로 $b$는 $\operatorname{Aut}(E/\iota(\mathbb{Q}))$와 함께 움직인다. $\pm i$는 대수적 정수이므로 $l = 1$로 잡을 수 있다.

**1.** $f_i = (X - i)(X + i)^2 = (X^2 + 1)(X + i)$이므로
$$
\begin{aligned}
f_i &= X^3 + iX^2 + X + i, \\
f_i' &= 3X^2 + 2iX + 1, \\
f_i^{(2)} &= 6X + 2i, \\
f_i^{(3)} &= 6
\end{aligned}
$$
이다. [[hermite-sum|에르미트 합]]의 (1)에 의해 에르미트 합은 이 네 다항식의 값의 합이다. $i$에서의 값은 차례로 $0$, $-4$, $8i$, $6$이고 $-i$에서의 값은 차례로 $0$, $0$, $-4i$, $6$이므로
$$
\begin{aligned}
\mathsf{H}(f_i; i) &= 2 + 8i, \\
\mathsf{H}(f_i; -i) &= 6 - 4i, \\
J_i &= 8 + 4i
\end{aligned}
$$
이다.

**2.** (2)에 의해, $i$를 $-i$로 보내는 자기동형 $\sigma$에서 $J_{-i} = \sigma(J_i) = 8 - 4i$이다. 따라서 $J_i J_{-i} = 64 + 16 = 80$이고 $(p - 1)! = 1$이므로 $m = 80$이다. 또 $D_i = i - (-i) = 2i$, $D_{-i} = -2i$이므로 $D = 4$이고 $B = 1$이다.

(1)의 꼴은
$$
\begin{aligned}
J_i &= 1! \cdot \bigl(1 \cdot 1 \cdot (2i)^2 + 2w_i\bigr) \\
&= -4 + 2w_i
\end{aligned}
$$
이고, $w_i = 6 + 2i$는 대수적 정수이다. $-i$에서는 켤레인 $w_{-i} = 6 - 2i$이다. (3)에서는 $l^{N(p-1)} B D^p = 4^2 = 16$이고 $m - 16 = 64$가 $2$로 나누어떨어진다.

**3.** 쓸 수 없다. $l\,|B|\,|D| = 4$는 $p = 2$보다 작지 않다. $80 \equiv 0 \pmod 2$이므로 법 $2$의 합동만으로는 $m \ne 0$이라는 것도 알 수 없다. $m \ne 0$은 여기서 직접 계산해서 안 것이다. $p \ge 5$이면 (4)의 가정이 성립한다.
:::

:::exercise[대수적 수가 되는 지수합]
$T$가 $\mathbb{A}$의 유한 부분집합이고 $c : T \to \mathbb{A}$가 함수라 하자.

1. $\displaystyle\sum_{x \in T} c(x)\exp(x)$가 대수적 수인 것은 정확히 $0$이 아닌 모든 $x \in T$에서 $c(x) = 0$일 때임을 보여라.
2. $a(e + 1)^2 + b(e - 1)^2 + ce = 2e^2 + 2$인 대수적 수 $a$, $b$, $c$를 모두 구하라.
:::

:::solution
**1.** $0$이 아닌 모든 $x \in T$에서 $c(x) = 0$이면 합은 $0 \notin T$일 때 $0$이고 $0 \in T$일 때 $c(0)\exp(0) = c(0)$이므로 대수적 수이다.

거꾸로 합이 대수적 수 $\gamma$라 하자. $T' = T \cup \{0\}$으로 두고 $c' : T' \to \mathbb{A}$를, $x \ne 0$이면 $c'(x) = c(x)$로, $0 \in T$이면 $c'(0) = c(0) - \gamma$로, $0 \notin T$이면 $c'(0) = -\gamma$로 정한다. $\mathbb{A}$는 체이므로([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)) $c'$의 값은 $\mathbb{A}$의 원소이고, $\sum_{x \in T'} c'(x)\exp(x) = \gamma - \gamma = 0$이다. [[lindemann-weierstrass-theorem|린데만–바이어슈트라스 정리]]의 (2)에 의해 모든 $x \in T'$에서 $c'(x) = 0$이므로, $0$이 아닌 모든 $x \in T$에서 $c(x) = 0$이다.

**2.** 등식을 $e^2$, $e$, $1$로 정리하면
$$
\begin{aligned}
&(a + b - 2)\,e^2 + (2a - 2b + c)\,e \\
&\quad + (a + b - 2) = 0
\end{aligned}
$$
이다. $e^2 = \exp(2)$, $e = \exp(1)$, $1 = \exp(0)$이고 세 계수는 대수적 수이므로, 린데만–바이어슈트라스 정리의 (2)를 $T = \{2, 1, 0\}$에 쓰면 세 계수가 모두 $0$이다. 곧 $a + b = 2$이고 $c = 2b - 2a$이다. 거꾸로 두 식을 만족하면 등식이 성립한다. 따라서 답은 대수적 수 $a$마다 하나씩 있는
$$
(a,\ b,\ c) = (a,\ 2 - a,\ 4 - 4a)
$$
이다. 예를 들어 $(1, 1, 0)$이 있다.
:::

:::exercise[지수함수의 값이 생성하는 공간의 차원]
$n$이 $0$ 이상인 정수이고 $\alpha_1, \dots, \alpha_n$이 복소수의 열이라 하자. $\mathbb{C}$를 $\mathbb{A}$ 위의 벡터공간으로 보고 $W = \operatorname{span}_{\mathbb{A}}(\exp(\alpha_1), \dots, \exp(\alpha_n))$으로 둔다.

1. $\alpha_1, \dots, \alpha_n$이 모두 대수적 수이면 $\dim_{\mathbb{A}} W$는 집합 $\{\alpha_1, \dots, \alpha_n\}$의 원소의 개수임을 보여라.
2. $\alpha_1$, $\alpha_2$가 서로 다른 실수이지만 $\dim_{\mathbb{A}} W = 1$인 예를 들어라.
:::

:::solution
**1.** 집합 $\{\alpha_1, \dots, \alpha_n\}$의 원소를 한 번씩 늘어놓은 열을 $\beta_1, \dots, \beta_m$이라 하자. 두 열 $\exp(\alpha_1), \dots, \exp(\alpha_n)$과 $\exp(\beta_1), \dots, \exp(\beta_m)$은 항으로 나타나는 수가 같으므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (2)의 (i)과 (iii)에 의해 생성이 같다. $\beta_1, \dots, \beta_m$은 서로 다른 대수적 수이므로 [[forms-of-lindemann-weierstrass|린데만–바이어슈트라스 정리의 다른 꼴]]의 (1)에 의해 $\exp(\beta_1), \dots, \exp(\beta_m)$은 $\mathbb{A}$ 위에서 일차독립이다. 따라서 이 열은 $W$의 기저이고, [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\dim_{\mathbb{A}} W = m$이다. $n = 0$이면 $m = 0$이고 $W = \{0\}$이다.

**2.** $\alpha_1 = \ln 2$, $\alpha_2 = \ln 3$으로 두면 [[exponential-function|지수함수]]의 (1)에 의해 두 값은 $2$와 $3$이다. $3 = \dfrac{3}{2} \cdot 2$이므로 $W = \operatorname{span}_{\mathbb{A}}(2)$이고, $2 \ne 0$이므로 차원은 $1$이다. $\ln 2 \ne \ln 3$이므로 원소의 개수 $2$와 다르다. 1에 의해 $\ln 2$와 $\ln 3$이 모두 대수적 수일 수는 없다.
:::

:::exercise[두 지수합의 비]
$T$가 $\mathbb{A}$의 유한 부분집합이고 $a, b : T \to \mathbb{A}$가 함수이며, $b(x) \ne 0$인 $x \in T$가 있다고 하자.
$$
\begin{aligned}
u &= \sum_{x \in T} a(x)\exp(x), \\
v &= \sum_{x \in T} b(x)\exp(x)
\end{aligned}
$$
로 둔다.

1. $v \ne 0$임을 보여라.
2. $\dfrac{u}{v}$가 대수적 수인 것은 정확히, 어떤 $\gamma \in \mathbb{A}$가 있어 모든 $x \in T$에서 $a(x) = \gamma\,b(x)$일 때임을 보여라. 이때 $\dfrac{u}{v} = \gamma$이다.
3. $\dfrac{e^2 + 1}{e + \sqrt{2}}$과 $\dfrac{3e + 3\sqrt{2}}{e + \sqrt{2}}$은 각각 초월수인가?
:::

:::solution
**1.** $v = 0$이면 [[lindemann-weierstrass-theorem|린데만–바이어슈트라스 정리]]의 (2)에 의해 모든 $x \in T$에서 $b(x) = 0$이 되어 가정과 어긋난다.

**2.** 모든 $x \in T$에서 $a(x) = \gamma\,b(x)$이면 $u = \gamma v$이므로 $\dfrac{u}{v} = \gamma$이고 이것은 대수적 수이다. 거꾸로 $\gamma = \dfrac{u}{v}$가 대수적 수라 하자. 그러면
$$
\begin{aligned}
&\sum_{x \in T} \bigl(a(x) - \gamma\,b(x)\bigr)\exp(x) \\
&\quad = u - \gamma v = 0
\end{aligned}
$$
이고 계수 $a(x) - \gamma\,b(x)$는 $\mathbb{A}$의 원소이므로([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)) 린데만–바이어슈트라스 정리의 (2)에 의해 모두 $0$이다.

**3.** 앞의 수에서 $T = \{0, 1, 2\}$로 두고 $x = 0, 1, 2$에서의 값을 차례로 적으면 $a$는 $1, 0, 1$이고 $b$는 $\sqrt{2}, 1, 0$이다. $a(2) = 1$이고 $b(2) = 0$이므로 $a(2) = \gamma\,b(2)$인 $\gamma$는 없다. 2에 의해 이 수는 초월수이다.

뒤의 수에서는 $a(x) = 3\,b(x)$가 모든 $x$에서 성립하므로 값은 $3$이고 대수적 수이다. 분자와 분모가 저마다 초월수라는 것만으로는 비에 대해 판정할 수 없다는 것을 이 예가 보여 준다.
:::

:::exercise[갈루아 군과 함께 움직이는 함수를 다항식으로 쓰기]
$F = \iota(\mathbb{Q})$이고 $E$, $G = \operatorname{Aut}(E/F)$는 [[galois-field-for-algebraic-numbers|유한 개의 대수적 수를 품는 분해체]]의 (2)–(5)의 것이다. $T$가 $E$의 공집합이 아닌 유한 부분집합이고, 모든 $\sigma \in G$와 $x \in T$에서 $\sigma(x) \in T$라 하자.

1. $h \in F[X]$이면, $b(x) = h(x)$로 정한 $b : T \to E$는 $G$와 함께 움직임을 보여라.
2. 거꾸로 $b : T \to E$가 $G$와 함께 움직이면, 모든 $x \in T$에서 $b(x) = h(x)$인 $h \in F[X]$가 있음을 보여라.
3. $h \in F[X]$이고 $h(x) \ne 0$인 $x \in T$가 있으면 $\displaystyle\sum_{x \in T} h(x)\exp(x) \ne 0$임을, [[conjugation-invariant-exponential-sums|갈루아 군과 함께 움직이는 계수의 지수합]]으로 보여라.
4. $X^3 - 2$의 복소수 근 $\theta_1, \theta_2, \theta_3$에 대하여 $\theta_1\exp(\theta_1) + \theta_2\exp(\theta_2) + \theta_3\exp(\theta_3) \ne 0$임을 보여라.
:::

:::solution
$\sigma \in G$이고 $h \in E[X]$일 때, $h$의 계수를 $\sigma$로 옮긴 다항식을 $h^{\sigma}$로 쓴다. [[evaluation-homomorphism|대입 준동형]]의 (5)에 의해 $x \in E$에서 $\sigma(h(x)) = h^{\sigma}(\sigma(x))$이다.

**1.** $h \in F[X]$이고 $\sigma$는 $F$의 원소를 그대로 두므로 $h^{\sigma} = h$이다. 따라서 $\sigma(b(x)) = \sigma(h(x)) = h(\sigma(x)) = b(\sigma(x))$이다.

**2.** $N = |T|$로 두고
$$
h = \sum_{y \in T} b(y) \prod_{z \in T - \{y\}} \frac{X - z}{y - z} \in E[X]
$$
로 정한다. $x \in T$를 대입하면 $y \ne x$인 항에는 인수 $x - x = 0$이 있고 $y = x$인 항의 곱은 $1$이므로 $h(x) = b(x)$이다. 각 항은 $0$이거나 차수가 $N - 1$이므로 $h$는 $0$이거나 차수가 $N - 1$ 이하이다.

$\sigma \in G$라 하자. $h^{\sigma}$도 $0$이거나 차수가 $N - 1$ 이하이다. 모든 $x \in T$에서
$$
\begin{aligned}
h^{\sigma}(\sigma(x)) &= \sigma(h(x)) = \sigma(b(x)) \\
&= b(\sigma(x)) = h(\sigma(x))
\end{aligned}
$$
이다. [[conjugate-product-of-exponential-sums|지수함수의 값의 합의 켤레들의 곱]]의 (1)의 (i)에 의해 $x$가 $T$를 움직이면 $\sigma(x)$는 $T$의 모든 원소가 된다. 곧 $h^{\sigma}$와 $h$는 $T$의 원소 $N$개에서 값이 같다. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (5)에 의해 $h^{\sigma} = h$이다. 그러므로 $h$의 계수는 모든 $\sigma \in G$에서 고정되고, 유한 개의 대수적 수를 품는 분해체의 (2)의 (iii)에 의해 $F$의 원소이다.

**3.** $T' = \{x \in T : h(x) \ne 0\}$으로 두면 가정에 의해 공집합이 아니다. $x \in T'$이고 $\sigma \in G$이면 $\sigma(x) \in T$이고 $h(\sigma(x)) = \sigma(h(x)) \ne 0$이므로 $\sigma(x) \in T'$이다. 따라서 1을 $T'$에 쓰면 $T'$에서 $h(x)$를 값으로 갖는 함수는 $G$와 함께 움직이고, 그 값은 모두 $0$이 아니다. 갈루아 군과 함께 움직이는 계수의 지수합에 의해 $\sum_{x \in T'} h(x)\exp(x) \ne 0$이다. $T - T'$의 항은 $0$이므로 이 합은 $T$ 위의 합과 같다.

**4.** $X^3 - 2 = (X - \theta_1)(X - \theta_2)(X - \theta_3)$이다. 세 근은 서로 다르다. 두 근이 $\theta$로 같으면 $X^3 - 2 = (X - \theta)^2 q$인 $q \in \mathbb{C}[X]$가 있고, [[formal-derivative|형식적 도함수]]의 (3)과 (4)에 의해 도함수 $3X^2$도 $\theta$를 근으로 가지므로 $\theta = 0$인데, $0^3 \ne 2$이다. $E$를 $F$에 $T = \{\theta_1, \theta_2, \theta_3\}$을 붙인 체로 둔다. $\sigma \in G$이면 $\sigma(\theta_j)^3 = \sigma(2) = 2$이므로 $\sigma(\theta_j) \in T$이다. $h = X$로 두면 $h(\theta_j) = \theta_j \ne 0$이므로 3에 의해 합은 $0$이 아니다.
:::
