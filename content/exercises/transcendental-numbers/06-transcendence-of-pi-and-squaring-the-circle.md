---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "21.5절 Exercises, 연습문제 26 (p.277) — 문제 'e + π, e − π, eπ 가운데 둘'과 같은 발상(두 초월수의 합과 곱 가운데 적어도 하나가 초월수임을 보인다)"
added: 2026-12-23
---

:::exercise[부분집합마다 곱해서 더하기]
$n$이 $0$ 이상인 정수이고 $D = \{1, \dots, n\}$이라 하자. $D$의 부분집합 $J$ 전체에 걸친 다음 두 합을 구하라. $J = \emptyset$의 곱은 $1$이다.
$$
\sum_{J \subseteq D} \prod_{j \in J} j, \qquad \sum_{J \subseteq D} \prod_{j \in J} \frac{1}{j}
$$
:::

:::solution
[[product-of-finite-sums|유한 합들의 곱의 전개]]의 (4)를 환 $\mathbb{R}$, $A = D$에 쓴다.

$g(j) = j$로 두면 첫째 합은
$$
\begin{aligned}
\prod_{j \in D} (1 + j) &= 2 \cdot 3 \cdots (n + 1) \\
&= (n + 1)!
\end{aligned}
$$
이다. $g(j) = \dfrac{1}{j}$로 두면 둘째 합은
$$
\begin{aligned}
\prod_{j \in D} \Bigl(1 + \frac{1}{j}\Bigr) &= \prod_{j \in D} \frac{j + 1}{j} \\
&= \frac{(n + 1)!}{n!} = n + 1
\end{aligned}
$$
이다.

$n = 0$이면 부분집합은 $\emptyset$ 하나이고 두 합은 모두 $1$이다. $n = 2$이면 부분집합은 $\emptyset, \{1\}, \{2\}, \{1, 2\}$이고 두 합은 $1 + 1 + 2 + 2 = 6 = 3!$과 $1 + 1 + \tfrac{1}{2} + \tfrac{1}{2} = 3$이다.
:::

:::exercise[X³ − X 의 근의 부분합과 e + 1/e]
$g = X^3 - X$의 근을 $\theta_1 = 0$, $\theta_2 = 1$, $\theta_3 = -1$로 늘어놓는다.

1. [[subset-sum-polynomial|근의 부분집합의 합을 근으로 갖는 다항식]]의 $k$, $r$과 다항식 $P$, $P_1$을 구하라.
2. 같은 항목의 (3)의 등식을 이 $g$에서 쓰고, 양쪽을 $e$로 나타내 확인하라.
3. $e + \dfrac{1}{e}$이 무리수임을 [[hilbert-lemma-on-exponential-sums|지수함수의 값의 합에 관한 힐베르트의 보조정리]]로 보여라.
:::

:::solution
**1.** $D = \{1, 2, 3\}$의 부분집합 여덟 개의 합은 다음과 같다.

| $J$ | $s_J$ |
|---|---|
| $\emptyset$, $\{1\}$ | $0$ |
| $\{2\}$, $\{1, 2\}$ | $1$ |
| $\{3\}$, $\{1, 3\}$ | $-1$ |
| $\{2, 3\}$, $\{1, 2, 3\}$ | $0$ |

합이 $0$인 것이 넷이므로 $k = 4$, $r = 4$이고
$$
\begin{aligned}
P_1 &= (X - 1)^2 (X + 1)^2 \\
&= (X^2 - 1)^2, \\
P &= X^4 (X^2 - 1)^2
\end{aligned}
$$
이다.

**2.** (3)의 등식은
$$
\begin{aligned}
&\bigl(1 + \exp(0)\bigr)\bigl(1 + \exp(1)\bigr) \\
&\qquad \cdot \bigl(1 + \exp(-1)\bigr) \\
&\quad = 4 + 2\exp(1) + 2\exp(-1)
\end{aligned}
$$
이다. 왼쪽은 $2(1 + e)\Bigl(1 + \dfrac{1}{e}\Bigr) = 2\Bigl(2 + e + \dfrac{1}{e}\Bigr)$이고 오른쪽은 $4 + 2e + \dfrac{2}{e}$이므로 두 쪽이 같다.

**3.** $e + \dfrac{1}{e} = \dfrac{m}{q}$인 정수 $m$과 자연수 $q$가 있다고 하자. $1$을 $q$번, $-1$을 $q$번 늘어놓은 길이 $2q$인 열을 $\beta_1, \dots, \beta_{2q}$라 하면 모든 항이 $0$이 아니고, $\mathbb{C}[X]$에서
$$
(X - \beta_1) \cdots (X - \beta_{2q}) = (X^2 - 1)^q
$$
이다. 오른쪽은 유리수 계수 다항식이므로 힐베르트의 보조정리의 가정이 성립한다. $e + \dfrac{1}{e} > 0$이므로 $m \ne 0$이고, 보조정리를 $k = -m$에 쓰면
$$
\sum_{i=1}^{2q} \exp(\beta_i) = q\Bigl(e + \frac{1}{e}\Bigr) \ne m
$$
이다. 이것은 $q\Bigl(e + \dfrac{1}{e}\Bigr) = m$과 어긋난다.
:::

:::exercise[대수적 수에서 0 이 되지 않는 삼각함수의 값]
$x$가 실수이고 대수적 수라 하자. 다음을 $\pi$가 초월수라는 것과 삼각함수의 성질만으로 보여라.

1. $x \ne 0$이면 $\sin x \ne 0$이다.
2. $\cos x \ne 0$이다.
3. $\sin x \ne \cos x$이다.
:::

:::solution
[[consequences-of-transcendence-of-pi|π 의 초월성의 따름]]의 (2)에 의해, $q$가 $0$이 아닌 유리수이면 $q\pi$는 초월수이다. 세 경우 모두, 결론이 거짓이면 $x$가 이런 꼴이 된다는 것을 보이면 된다.

**1.** $\sin x = 0$이면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $x = k\pi$인 정수 $k$가 있다. $x \ne 0$이므로 $k \ne 0$이고 $x$는 초월수가 되어 가정과 어긋난다.

**2.** $\cos x = 0$이면 같은 (5)에 의해 $x = \dfrac{\pi}{2} + k\pi = \dfrac{2k + 1}{2}\pi$인 정수 $k$가 있다. $2k + 1$은 홀수이므로 $0$이 아니고, $x$는 초월수가 되어 어긋난다.

**3.** $\sin x = \cos x$이면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos(2x) = (\cos x)^2 - (\sin x)^2 = 0$이다. $2x$도 대수적 수이므로([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)) 2를 $2x$에 쓰면 어긋난다.

1에서 $x \ne 0$은 뺄 수 없다. $\sin 0 = 0$이고 $0$은 대수적 수이다.
:::

:::exercise[지수함수의 값의 비가 1 의 거듭제곱근인 경우]
1. $\alpha$, $\beta$가 서로 다른 대수적 수이면, 어떤 자연수 $n$에서도 $\Bigl(\dfrac{\exp(\alpha)}{\exp(\beta)}\Bigr)^n = 1$이 아님을 보여라.
2. 대수적 수가 아닌 복소수를 허락하면 1의 결론이 깨지는 $\alpha \ne \beta$와 $n$을, $\dfrac{\exp(\alpha)}{\exp(\beta)} \ne 1$이 되도록 찾아라.
:::

:::solution
**1.** $\Bigl(\dfrac{\exp(\alpha)}{\exp(\beta)}\Bigr)^n = 1$인 자연수 $n$이 있다고 하자. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (2)와 (3)에 의해 왼쪽은 $\exp(n(\alpha - \beta))$이고, $1 = \exp(0)$이다. $n(\alpha - \beta)$와 $0$은 대수적 수이므로([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)) [[consequences-of-transcendence-of-pi|π 의 초월성의 따름]]의 (4)에 의해 $n(\alpha - \beta) = 0$이다. $n \ne 0$이므로 $\alpha = \beta$가 되어 어긋난다.

**2.** $\alpha = \dfrac{2\pi i}{3}$, $\beta = 0$, $n = 3$으로 두면 비는 $\exp\Bigl(\dfrac{2\pi i}{3}\Bigr)$이고 그 세제곱은 $\exp(2\pi i) = 1$이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)). $\dfrac{2\pi}{3} \notin 2\pi\mathbb{Z}$이므로 같은 항목의 (3)에 의해 비는 $1$이 아니다. 여기서 $\alpha$는 π 의 초월성의 따름의 (2)에 의해 초월수이다.
:::

:::exercise[e + π, e − π, eπ 가운데 둘]
$e + \pi$, $e - \pi$, $e\pi$ 가운데 적어도 둘은 초월수임을 보여라.
:::

:::solution
세 수 가운데 어느 두 수를 골라도 둘이 모두 대수적 수일 수는 없음을 보이면 된다. 그러면 대수적 수는 많아야 하나이다. 대수적 수의 합, 차, 곱, $0$이 아닌 수로 나눈 몫이 대수적 수라는 것은 [[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)이다. [[transcendence-of-pi|π 는 초월수이다]]의 (2)에 의해 $\pi$는 초월수이다.

*$e + \pi$와 $e - \pi$가 대수적 수일 때.* 두 수의 차의 절반 $\pi$가 대수적 수가 되어 어긋난다.

*$e + \pi$와 $e\pi$가 대수적 수일 때.* [[consequences-of-transcendence-of-pi|π 의 초월성의 따름]]의 (3)과 어긋난다.

*$e - \pi$와 $e\pi$가 대수적 수일 때.* $a = e - \pi$, $b = e\pi$로 두면
$$
(e + \pi)^2 = (e - \pi)^2 + 4e\pi = a^2 + 4b
$$
는 대수적 수이다. 대수적 수 전체의 체의 (2)의 (ii)에 의해 $e + \pi$도 대수적 수이다. 그러면 $e + \pi$와 $e - \pi$가 모두 대수적 수이므로 첫째 경우와 어긋난다.

이 논증은 세 수 가운데 어느 것이 초월수인지는 말해 주지 않는다.
:::

:::exercise[힐베르트의 보조정리에서 정수항이 없는 경우]
$r \ge 1$이고 $\beta_1, \dots, \beta_r$이 복소수의 열이며, $\mathbb{C}[X]$에서 $P_1^{\iota} = (X - \beta_1) \cdots (X - \beta_r)$인 $P_1 \in \mathbb{Q}[X]$가 있다고 하자. $I = \{1, \dots, r\}$로 두고, $\beta_i = \beta_j$인 순서쌍 $(i, j) \in I \times I$의 개수를 $k$라 하자.

1. $\displaystyle\Bigl(\sum_{i \in I} \exp(\beta_i)\Bigr)\Bigl(\sum_{j \in I} \exp(-\beta_j)\Bigr)$를, $\beta_i \ne \beta_j$인 순서쌍 $(i, j)$에 걸친 합과 정수 $k$로 나타내라. $k \ge r$임을 보여라.
2. $\beta_i \ne \beta_j$인 순서쌍 $(i, j)$ 전체에 걸친 $X - (\beta_i - \beta_j)$의 곱이 $Q_1^{\iota}$와 같은 $Q_1 \in \mathbb{Q}[X]$가 있음을 보여라.
3. $\displaystyle\sum_{i=1}^{r} \exp(\beta_i) \ne 0$임을 보여라.
:::

:::solution
$N = \{(i, j) \in I \times I : \beta_i \ne \beta_j\}$로 두자. $N$의 원소는 $r^2 - k$개이다.

**1.** [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (10)과 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 곱은 모든 $(i, j) \in I \times I$에 걸친 $\exp(\beta_i - \beta_j)$의 합이다. $\beta_i = \beta_j$인 $k$개의 항은 $\exp(0) = 1$이므로
$$
\begin{aligned}
&\Bigl(\sum_{i \in I} \exp(\beta_i)\Bigr)\Bigl(\sum_{j \in I} \exp(-\beta_j)\Bigr) \\
&\quad = \iota(k) + \sum_{(i, j) \in N} \exp(\beta_i - \beta_j)
\end{aligned}
$$
이다. $(i, i)$ 꼴의 순서쌍 $r$개는 모두 $\beta_i = \beta_i$를 만족하므로 $k \ge r$이다.

**2.** $R = \mathbb{Q}[X_1, \dots, X_r]$로 두고, 부정원을 $Y$로 쓴 다항식환 $R[Y]$에서
$$
H = \prod_{(i, j) \in I \times I} \bigl(Y - (X_i - X_j)\bigr)
$$
로 둔다. $H$의 계수는 $R$의 원소이다.

*계수는 대칭다항식이다.* $\sigma : I \to I$가 전단사이면, $f$에 $f(X_{\sigma(1)}, \dots, X_{\sigma(r)})$을 대응시키는 함수 $\varphi_\sigma : R \to R$는 $1$을 $1$로 보내는 환 준동형이다([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)). [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (10)의 (ii)에 의해 $H$의 계수를 $\varphi_\sigma$로 옮긴 다항식은 $Y - (X_{\sigma(i)} - X_{\sigma(j)})$들의 곱이다. $(i, j)$에 $(\sigma(i), \sigma(j))$를 대응시키는 함수는 $I \times I$에서 자신으로 가는 전단사이므로 같은 항목의 (3)에 의해 이 곱은 $H$이다. 따라서 $H$의 모든 계수 $h$에서 $\varphi_\sigma(h) = h$이고, $\sigma$는 아무 전단사였으므로 $h$는 [[elementary-symmetric-polynomials|대칭다항식]]이다.

*근을 넣은 값은 유리수이다.* $f$에 $f^{\iota}(\beta_1, \dots, \beta_r)$을 대응시키는 함수 $\psi : R \to \mathbb{C}$는 $1$을 $1$로 보내는 환 준동형이고 $X_i$를 $\beta_i$로 보낸다(여러 변수의 대입 준동형의 (4)). $H$의 계수를 $\psi$로 옮긴 다항식을 $H^{\psi}$라 하면
$$
H^{\psi} = \prod_{(i, j) \in I \times I} \bigl(Y - (\beta_i - \beta_j)\bigr)
$$
이다. $P_1$은 차수가 $r$인 모닉 다항식이고 $\beta$는 그 근을 늘어놓은 열이므로, [[roots-and-coefficients|근과 계수의 관계]]의 (5)의 (i)에 의해 $H^{\psi}$의 계수는 모두 $\iota(\mathbb{Q})$의 원소이다. 곧 $Q^{\iota} = H^{\psi}$인 $Q \in \mathbb{Q}[Y]$가 있다.

*$0$인 근을 뗀다.* $N$에 걸친 곱을 $H_1$이라 하면 $H^{\psi} = Y^k H_1$이다. 따라서 $Q^{\iota}$의, 그리고 $\iota$가 단사이므로 $Q$의 $0$차부터 $k - 1$차까지의 계수는 모두 $0$이고, $Q = Y^k Q_1$인 $Q_1 \in \mathbb{Q}[Y]$가 있다. $Y^k Q_1^{\iota} = Y^k H_1$이고 $\mathbb{C}[Y]$는 정역이므로([[degree-of-a-polynomial|다항식의 차수]]의 (6)) $Q_1^{\iota} = H_1$이다. 부정원의 이름을 $X$로 바꾸면 바라던 것이다.

**3.** $N$의 원소를 한 번씩 늘어놓고 $\beta_i - \beta_j$를 차례로 적은 열은 모든 항이 $0$이 아니고, 2에 의해 [[hilbert-lemma-on-exponential-sums|지수함수의 값의 합에 관한 힐베르트의 보조정리]]의 가정을 만족한다($N = \emptyset$이면 빈 열이고 $Q_1 = 1$이다). $k \ge r \ge 1$이므로 $k \ne 0$이고, 보조정리에 의해 1의 오른쪽은 $0$이 아니다. 따라서 왼쪽의 두 인수는 모두 $0$이 아니다.

$r = 0$이면 합은 빈 합 $0$이므로 $r \ge 1$이라는 조건은 뺄 수 없다. 힐베르트의 보조정리와 달리 $\beta_i = 0$인 $i$가 있어도 된다.
:::

:::exercise[자와 컴퍼스로 할 수 없는 다른 작도]
$\operatorname{Con}$은 $0$과 $1$에서 자와 컴퍼스로 작도할 수 있는 점 전체의 집합이다. $a, b, a', b', c, d$는 모두 $\operatorname{Con}$의 원소이고 $R = |b - a| > 0$, $\rho = |b' - a'|$이라 하자.

1. $m$이 자연수이고 $\lambda$가 $0$이 아닌 실수인 대수적 수이면 $|d - c|^m \ne \lambda\pi$임을 보여라.
2. $R \ne \rho$이면 $|d - c|^2 = \pi(R^2 - \rho^2)$이 아님을 보여라. 곧 중심이 같고 반지름이 $R$, $\rho$인 두 원 사이의 부분과 넓이가 같은 정사각형의 한 변은 이렇게 얻을 수 없다.
3. $|d - c|^3 = \dfrac{4}{3}\pi R^3$이 아님을 보여라. 오른쪽은 반지름이 $R$인 공의 부피로 알려진 값이고, 이 문제에서는 등식만 다룬다.
4. 2에서 $R = \rho$이면 어떻게 되는가?
:::

:::solution
**1.** [[degree-of-a-constructible-point|작도할 수 있는 점의 차수]]의 (1), (2)와 [[constructible-numbers-form-a-field|작도할 수 있는 점은 체를 이룬다]]의 (1)에 의해 $d - c \in \operatorname{Con}$이고 $|d - c|$는 대수적 수이다. 따라서 $|d - c|^m$도 대수적 수이다([[field-of-algebraic-numbers|대수적 수 전체의 체]]의 (1)). 한편 [[consequences-of-transcendence-of-pi|π 의 초월성의 따름]]의 (2)에 의해 $\lambda\pi$는 초월수이다. 그러므로 둘은 같지 않다.

**2.** 1에서처럼 $R$, $\rho$는 대수적 수이므로 $\lambda = R^2 - \rho^2$도 대수적 수이다. $R$, $\rho$는 $0$ 이상이고 서로 다르므로 $\lambda = (R - \rho)(R + \rho) \ne 0$이다($R > 0$이므로 $R + \rho > 0$이다). 1을 $m = 2$에 쓴다. $R < \rho$이면 $\lambda < 0$이므로 등식이 성립하지 않는 것이 바로 보인다.

**3.** $\lambda = \dfrac{4}{3}R^3$은 $0$이 아닌 대수적 수이다. 1을 $m = 3$에 쓴다.

**4.** 오른쪽이 $0$이므로 $c = d$로 두면 등식이 성립한다. $c = d = 0 \in \operatorname{Con}$이면 된다. $\lambda \ne 0$이라는 조건이 쓰이는 곳이다.
:::
