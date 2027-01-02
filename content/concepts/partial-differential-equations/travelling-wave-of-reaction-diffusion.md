---
title: 진행파와 그 빠르기의 부호
title_en: Travelling Waves and the Sign of Their Speed
aliases: [반응확산 방정식의 진행파, 진행파 해, 평면 진행파, 진행파의 빠르기, travelling wave, traveling wave, travelling front, planar wave, wave speed]
kind: definition
field: partial-differential-equations
msc: ["35C07", "35K57", "34C37"]
level: grad
summary: 반응확산 방정식에서 모양을 바꾸지 않고 일정한 빠르기로 움직이며 두 상수 1과 0을 잇는 단조로운 해를 진행파라 한다. 빠르기에 기울기의 제곱의 적분을 곱한 것은 반응항의 적분과 같으므로, 어느 상태가 밀고 나아가는지는 그 적분의 부호가 정한다.
requires: [reaction-diffusion-equation, derivative-and-monotonicity, mean-value-theorem, intermediate-value-theorem, limits-of-monotone-functions, fundamental-theorem-of-calculus-second-form, improper-integral-on-open-interval, improper-integral-of-nonnegative-function, chain-rule, natural-logarithm]
sources:
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절 식 (1.2) (p.1), 쌍안정형 (B)의 보기와 식 (1.3)의 앞뒤 (p.2)"
    checked: original
    note: "출처는 f 의 적분이 양수라는 가정 (1.2) 아래에서 u(t, x) = U(x − ct) 꼴의 해와 그 식 (1.3)을 적고, 조건을 0 < U < 1 로 둔다. 모양이 순감소한다는 것은 증명 없이 문헌을 가리키며 적는다. 이 항목은 φ′ < 0 을 정의에 넣고 f 의 적분의 부호는 정하지 않는다. 예시 '삼차식의 진행파를 대입으로 찾기'의 반응항은 출처가 쌍안정형의 보기로 드는 u(1 − u)(u − ρ) 와 같고, 출처의 ρ 는 (0, 1/2) 에 든다. (1)–(6)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J$는 $[0, 1]$을 포함하는 열린구간이고 $f : J \to \mathbb{R}$는 연속미분가능하며 $f(0) = f(1) = 0$이다. $F(s) = \int_0^s f$로 쓴다. [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \operatorname{lap} u + f(u)$를 생각한다.

**진행파.** 실수 $c$와 두 번 연속미분가능한 함수 $\varphi : \mathbb{R} \to \mathbb{R}$가 다음 셋을 만족하면 $\varphi$를 ($f$의) 빠르기 $c$의 **진행파**(travelling wave)라 한다.

- 모든 $z$에서 $\varphi(z) \in J$이고 $\varphi'' + c\varphi' + f(\varphi) = 0$이다.
- 모든 $z$에서 $\varphi'(z) < 0$이다.
- $z \to -\infty$일 때 $\varphi(z) \to 1$이고 $z \to \infty$일 때 $\varphi(z) \to 0$이다.

이때 $\varphi$의 값 전체는 $(0, 1)$이다. $\varphi$가 진행파이고 $s \in \mathbb{R}$이면 $\varphi(z - s)$도 같은 빠르기의 진행파이다. 이것을 $\varphi$를 **옮긴 것**이라 한다.

다음이 성립한다. (1)–(5)에서 $\varphi$는 빠르기 $c$의 진행파이다.

1. (끝에서 평평하다) $z \to \pm\infty$일 때 $\varphi'(z) \to 0$이고 $\varphi''(z) \to 0$이다.
2. (**빠르기의 부호**) $0 < \int_{-\infty}^{\infty} (\varphi')^2 < \infty$이고
   $$
   c\int_{-\infty}^{\infty} (\varphi')^2 = \int_0^1 f = F(1)
   $$
   이다. 따라서 $c$의 부호는 $F(1)$의 부호와 같다. $F(1) > 0$이면 $c > 0$, $F(1) = 0$이면 $c = 0$, $F(1) < 0$이면 $c < 0$이다.
3. (뒤집기) $\tilde f(s) = -f(1 - s)$, $\tilde\varphi(z) = 1 - \varphi(-z)$로 두면 $\tilde\varphi$는 $\tilde f$의 빠르기 $-c$의 진행파이고 $\int_0^1 \tilde f = -F(1)$이다.
4. (단위) $\kappa$, $r$, $K$가 양수이면
   $$
   \begin{aligned}
   &U(x, t) \\
   &\ = K\varphi\Bigl(\sqrt{\tfrac{r}{\kappa}}\,\bigl(x - c\sqrt{\kappa r}\,t\bigr)\Bigr)
   \end{aligned}
   $$
   는 $\mathbb{R}^2$에서 $\partial_tU = \kappa\,\partial_1\partial_1U + rKf(U/K)$를 만족한다. 곧 빠르기의 단위는 $\sqrt{\kappa r}$, 길이의 단위는 $\sqrt{\kappa/r}$이다.
5. (적분) $|\varphi'|$은 유계이고, $B$가 그 상계이면 $\int_{-\infty}^{\infty} |\varphi'| = 1$이고 $\int_{-\infty}^{\infty} (\varphi')^2 \le B$이다.
6. (**평면 진행파**) $c$가 실수이고 $\psi : \mathbb{R} \to J$가 두 번 연속미분가능하며 $e \in \mathbb{R}^n$, $\lVert e \rVert = 1$이라 하자. $u(x, t) = \psi(x \cdot e - ct)$가 $\mathbb{R}^n \times \mathbb{R}$에서 $\partial_tu = \operatorname{lap} u + f(u)$를 만족하는 것은 정확히 $\psi'' + c\psi' + f(\psi) = 0$일 때이다. $\psi$가 진행파이면 이 $u$를 방향 $e$의 평면 진행파라 한다.
:::

:::english
Let $J$ be an open interval containing $[0, 1]$ and let $f : J \to \mathbb{R}$ be continuously differentiable with $f(0) = f(1) = 0$. Write $F(s) = \int_0^s f$. Consider the reaction–diffusion equation $\partial_tu = \operatorname{lap} u + f(u)$.

**Travelling wave.** Let $c$ be real and let $\varphi : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable. Then $\varphi$ is called a **travelling wave** (of $f$) with speed $c$ if: $\varphi(z) \in J$ and $\varphi'' + c\varphi' + f(\varphi) = 0$ for all $z$; $\varphi'(z) < 0$ for all $z$; $\varphi(z) \to 1$ as $z \to -\infty$ and $\varphi(z) \to 0$ as $z \to \infty$.

The set of values of $\varphi$ is then $(0, 1)$. If $\varphi$ is a travelling wave and $s \in \mathbb{R}$, then $\varphi(z - s)$ is a travelling wave with the same speed, called a **shift** of $\varphi$.

The following hold. In (1)–(5), $\varphi$ is a travelling wave with speed $c$.

1. (Flat at the ends) $\varphi'(z) \to 0$ and $\varphi''(z) \to 0$ as $z \to \pm\infty$.
2. (**Sign of the speed**) $0 < \int_{-\infty}^{\infty} (\varphi')^2 < \infty$ and $c\int_{-\infty}^{\infty} (\varphi')^2 = \int_0^1 f = F(1)$. Hence $c$ has the sign of $F(1)$: $c > 0$ if $F(1) > 0$, $c = 0$ if $F(1) = 0$, and $c < 0$ if $F(1) < 0$.
3. (Reflection) With $\tilde f(s) = -f(1 - s)$ and $\tilde\varphi(z) = 1 - \varphi(-z)$, $\tilde\varphi$ is a travelling wave of $\tilde f$ with speed $-c$, and $\int_0^1 \tilde f = -F(1)$.
4. (Units) If $\kappa$, $r$, $K$ are positive, then $U(x, t) = K\varphi\bigl(\sqrt{r/\kappa}\,(x - c\sqrt{\kappa r}\,t)\bigr)$ satisfies $\partial_tU = \kappa\,\partial_1\partial_1U + rKf(U/K)$ on $\mathbb{R}^2$. Thus $\sqrt{\kappa r}$ is the unit of speed and $\sqrt{\kappa/r}$ the unit of length.
5. (Integrals) $|\varphi'|$ is bounded, and if $B$ is an upper bound of it, then $\int_{-\infty}^{\infty} |\varphi'| = 1$ and $\int_{-\infty}^{\infty} (\varphi')^2 \le B$.
6. (**Planar waves**) Let $c$ be real, let $\psi : \mathbb{R} \to J$ be twice continuously differentiable, and let $e \in \mathbb{R}^n$ with $\lVert e \rVert = 1$. Then $u(x, t) = \psi(x \cdot e - ct)$ satisfies $\partial_tu = \operatorname{lap} u + f(u)$ on $\mathbb{R}^n \times \mathbb{R}$ exactly when $\psi'' + c\psi' + f(\psi) = 0$. If $\psi$ is a travelling wave, this $u$ is called the planar wave in the direction $e$.
:::

## 직관

마른 풀밭에 불이 붙으면 탄 곳과 타지 않은 곳의 경계가 거의 같은 모양으로 나아갑니다. 탄 곳을 $1$, 타지 않은 곳을 $0$으로 적고 경계와 함께 걸어가면서 보면 그래프가 움직이지 않습니다. 진행파는 이런 해입니다. 확산은 경계를 눕히고 반응은 세우는데, 둘이 비기는 모양과 빠르기를 찾는 일이 상미분방정식 $\varphi'' + c\varphi' + f(\varphi) = 0$ 하나로 줄어듭니다.

이 식은 $z$를 시각으로 읽으면 마찰이 있는 공의 운동입니다. 자리는 $\varphi$, 퍼텐셜은 $F$, 마찰계수는 $c$입니다. 공은 높이 $F(1)$인 곳에서 떠나 높이 $F(0) = 0$인 곳에 가서 멈춥니다. 떠날 때와 멈출 때 속도가 $0$이므로 두 높이의 차이는 모두 마찰로 잃은 양입니다. (2)는 이 셈입니다. $F(1) < 0$이면 더 높은 곳에 가서 멈추므로 마찰이 음수여야 하고, 그때 $0$인 상태가 $1$인 상태를 밀어냅니다.

[[viscous-shock-profile|점성 충격파]]도 모양을 바꾸지 않는 해입니다. 거기서는 보존법칙 때문에 빠르기가 양 끝의 값과 유량만으로 정해집니다. 여기서는 $f$가 양을 만들고 없애므로 끝의 값 $1$과 $0$만으로는 빠르기가 정해지지 않고, $f$ 전체가 관여합니다.

## 증명

:::idea
$\tfrac12(\varphi')^2 + F(\varphi)$를 미분하면 $-c(\varphi')^2$만 남는다. 이 함수는 단조이므로 양 끝에서 극한이 있고, 그 극한이 (1)과 (2)를 준다.
:::

:::hint
$\varphi$는 유계입니다. $|\varphi'|$이 한쪽 끝 가까이에서 어떤 양수보다 늘 크면 무슨 일이 생깁니까?
:::

:::hint
(2)에서는 $\tfrac12(\varphi')^2 + F(\varphi)$의 양 끝의 값을 견주세요.
:::

:::proof
$\varphi$는 [[derivative-and-monotonicity|순감소]]하고 두 끝의 극한이 $1$과 $0$이므로 값은 모두 $(0, 1)$에 들고, [[intermediate-value-theorem|사잇값 정리]]에 의해 $(0, 1)$의 모든 수를 값으로 갖는다. 옮긴 것에 대한 말은 방정식에 $z$가 직접 나오지 않는다는 데서 나온다.

**(1).** $\mathcal{E} = \tfrac12(\varphi')^2 + F(\varphi)$라 하자. [[chain-rule|연쇄법칙]]에 의해
$$
\mathcal{E}' = \varphi'\bigl(\varphi'' + f(\varphi)\bigr) = -c(\varphi')^2
$$
이므로 $\mathcal{E}$는 $c \ge 0$이면 단조감소, $c \le 0$이면 단조증가이다. $z \to \infty$라 하자. [[limits-of-monotone-functions|단조함수의 극한]]의 (3)에 의해 $\mathcal{E}$는 실수로 수렴하거나 $\infty$나 $-\infty$로 발산하고, $F(\varphi) \to F(0) = 0$이다. 그러므로 $(\varphi')^2$은 $0$ 이상인 실수로 수렴하거나 $\infty$로 발산한다. 극한이 $0$이 아니면 양수 $\delta$와 $z_0$이 있어 $z \ge z_0$에서 $|\varphi'(z)| \ge \delta$이고, [[mean-value-theorem|평균값 정리]]에 의해 $|\varphi(z_0 + m) - \varphi(z_0)| \ge \delta m$이 모든 자연수 $m$에서 성립한다. 이것은 $0 < \varphi < 1$과 어긋난다. 따라서 $\varphi' \to 0$이다. $z \to -\infty$인 경우도 $F(\varphi) \to F(1)$을 쓰면 같은 논증이 된다. 방정식에서 $\varphi'' = -c\varphi' - f(\varphi)$이고 $f(0) = f(1) = 0$이므로 $\varphi'' \to 0$이다.

**(5).** $\varphi'$은 연속이고 양 끝에서 $0$으로 가므로 유계이다. $a < b$이면 $\int_a^b |\varphi'| = \varphi(a) - \varphi(b)$이고 $a \to -\infty$, $b \to \infty$일 때 $1$로 간다. $(\varphi')^2 \le B|\varphi'|$이므로 $\int_a^b (\varphi')^2 \le B$이고, $0$ 이상인 함수의 적분은 유계이면 [[improper-integral-of-nonnegative-function|수렴한다]]((1)). 양쪽이 무한한 구간 위의 적분은 [[improper-integral-on-open-interval|열린구간 위의 이상적분]]의 것이다.

**(2).** $(\varphi')^2$은 연속이고 양수이므로 그 적분은 양수이고, (5)에 의해 유한하다. $a < b$에서 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리]]에 의해 $c\int_a^b (\varphi')^2 = \mathcal{E}(a) - \mathcal{E}(b)$이다. (1)에 의해 $a \to -\infty$이면 $\mathcal{E}(a) \to F(1)$이고 $b \to \infty$이면 $\mathcal{E}(b) \to F(0) = 0$이다. 이것이 등식이고, 적분이 양수이므로 부호에 대한 말이 나온다.

**(3).** $\tilde f$는 $[0, 1]$을 포함하는 열린구간 $\{s : 1 - s \in J\}$에서 연속미분가능하고 $\tilde f(0) = \tilde f(1) = 0$이다. $\tilde\varphi'(z) = \varphi'(-z) < 0$, $\tilde\varphi''(z) = -\varphi''(-z)$이므로
$$
\begin{aligned}
&\tilde\varphi''(z) - c\tilde\varphi'(z) + \tilde f(\tilde\varphi(z)) \\
&\ = -\bigl(\varphi'' + c\varphi' + f(\varphi)\bigr)(-z) = 0
\end{aligned}
$$
이다. $z \to -\infty$이면 $\tilde\varphi(z) \to 1 - 0 = 1$이고 $z \to \infty$이면 $\tilde\varphi(z) \to 0$이다. 적분은 $s$를 $1 - s$로 바꾸면 나온다.

**(4).** $z = \sqrt{r/\kappa}\,x - crt$로 쓰면 $\sqrt{r/\kappa}\cdot c\sqrt{\kappa r} = cr$이므로 $U = K\varphi(z)$이다. $\partial_tU = -crK\varphi'(z)$이고 $\kappa\,\partial_1\partial_1U = rK\varphi''(z)$이므로
$$
\begin{aligned}
&\kappa\,\partial_1\partial_1U + rKf(U/K) - \partial_tU \\
&\ = rK\bigl(\varphi'' + c\varphi' + f(\varphi)\bigr)(z) = 0
\end{aligned}
$$
이다.

**(6).** $z = x \cdot e - ct$로 쓰면 $\partial_tu = -c\psi'(z)$, $\partial_j\partial_ju = e_j^2\psi''(z)$이고 $e_1^2 + \dots + e_n^2 = 1$이므로 $\operatorname{lap} u = \psi''(z)$이다. 따라서 $\operatorname{lap} u + f(u) - \partial_tu = (\psi'' + c\psi' + f(\psi))(z)$이다. $(x, t)$가 $\mathbb{R}^n \times \mathbb{R}$ 전체를 움직이면 $z$는 모든 실수를 지나므로 두 조건은 같다.
:::

## 예시와 반례

:::example[삼차식의 진행파를 대입으로 찾기]
$0 < a < 1$이고 $f(s) = s(1 - s)(s - a)$라 합시다. $\varphi(z) = \dfrac{1}{1 + e^{z/\sqrt2}}$을 넣어 봅니다. $\varphi' = -\tfrac{1}{\sqrt2}\varphi(1 - \varphi) < 0$이고 $\varphi'' = \tfrac12\varphi(1 - \varphi)(1 - 2\varphi)$이므로
$$
\begin{aligned}
&\varphi'' + c\varphi' + f(\varphi) \\
&\ = \varphi(1 - \varphi)\Bigl(\frac12 - \frac{c}{\sqrt2} - a\Bigr)
\end{aligned}
$$
입니다. $\varphi$가 든 항이 지워져 상수만 남았습니다. 그러므로 $c = \tfrac{1 - 2a}{\sqrt2}$이면 이것은 진행파입니다. $a < \tfrac12$이면 $1$이, $a > \tfrac12$이면 $0$이 밀고 나아가고, $a = \tfrac12$이면 서 있습니다.

(2)로 확인해 봅니다. $a = \tfrac14$이면 $c = \tfrac{\sqrt2}{4} \approx 0.354$입니다. $s = \varphi(z)$로 바꾸면 $\int(\varphi')^2 = \tfrac{1}{\sqrt2}\int_0^1 s(1 - s)\,ds = \tfrac{\sqrt2}{12}$이므로 왼쪽은 $\tfrac{\sqrt2}{4}\cdot\tfrac{\sqrt2}{12} = \tfrac1{24}$입니다. 오른쪽은 $\int_0^1 s(1 - s)(s - \tfrac14)\,ds = \tfrac1{12} - \tfrac1{24} = \tfrac1{24}$로 같습니다.
:::

:::example[단위를 붙인 빠르기와 너비]
위의 $a = \tfrac14$인 진행파에서 확산계수가 $\kappa = 0.5$ (m²/일), 반응의 빠르기가 $r = 0.02$ (1/일)라고 합시다. $\sqrt{\kappa r} = 0.1$이므로 (4)에 의해 빠르기는 $0.1 \times 0.354 \approx 0.035$ (m/일)이고, $100$일에 약 $3.5$ m를 갑니다.

값이 $0.9$에서 $0.1$로 내려가는 데 드는 너비는 $z$로 $2\sqrt2\ln 9 \approx 6.21$이고([[natural-logarithm|로그]]로 $\varphi(z) = 0.1$을 풀면 $z = \sqrt2\ln 9$입니다), 길이의 단위가 $\sqrt{\kappa/r} = 5$ m이므로 약 $31$ m입니다. 이 경계가 제 너비만큼 나아가는 데는 약 $880$일이 걸립니다.
:::

:::counterexample[반응이 없는 방정식과 진행파]
$f = 0$이면 진행파가 없습니다. $\varphi'' + c\varphi' = 0$이면 $\varphi' e^{cz}$이 상수이므로, $c \ne 0$이면 $\varphi = A + Be^{-cz}$이고 $c = 0$이면 일차함수입니다. 상수가 아니면 어느 한쪽 끝에서 유계가 아니므로 $1$과 $0$을 이을 수 없습니다. 퍼지기만 하는 온도의 경계는 시간이 지날수록 눕고, 같은 모양으로 움직이지 않습니다.
:::

## 확인 질문

:::check[f의 빠르기 c인 진행파가 φ이다. 반응이 네 배 빨라져 4f가 되면 진행파와 빠르기는 어떻게 되는가?]
$\varphi(2z)$를 넣으면 $4\varphi'' + 2c'\varphi' + 4f(\varphi) = 0$이어야 하므로 $c' = 2c$입니다. 빠르기는 두 배가 되고 너비는 반으로 줄어듭니다. (4)에서 $\kappa = 1$, $r = 4$, $K = 1$로 둔 것입니다.
:::

:::check[f(s) = s(1 − s)일 때 서 있는 진행파나 왼쪽으로 가는 진행파가 있는가?]
없습니다. $F(1) = \tfrac12 - \tfrac13 = \tfrac16 > 0$이므로 (2)에 의해 진행파의 빠르기는 양수입니다. 이 물음에서 진행파는 왼쪽 끝이 $1$인 것입니다. $u(x, t) = \varphi(-x - ct)$는 오른쪽 끝이 $1$이고 왼쪽으로 가는 해이며, 이때에도 $1$이 $0$을 밀어냅니다.
:::
