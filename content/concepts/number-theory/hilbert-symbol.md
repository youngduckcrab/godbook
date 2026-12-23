---
title: 힐베르트 기호
title_en: Hilbert Symbol
aliases: [힐베르트 기호의 정의, 체의 힐베르트 기호, "ax² + by² = z² 의 풀이 기호", Hilbert symbol over a field, quadratic Hilbert symbol]
kind: definition
field: number-theory
msc: ["11E08", "11E81", "11S99"]
level: undergrad
summary: 표수가 2 가 아닌 체의 0 이 아닌 두 원소 a, b 에 대하여, 방정식 ax² + by² = z² 이 (0, 0, 0) 이 아닌 해를 가지면 1, 갖지 않으면 −1 인 수를 힐베르트 기호라 한다. 이 값은 a, b 에 0 이 아닌 제곱을 곱해도 바뀌지 않고, a 를 고정하면 z² − ax² 꼴의 0 이 아닌 값 전체가 이루는 군에 b 가 드는지를 말한다. 실수에서는 a, b 가 둘 다 음수일 때만 −1 이다.
requires: [field, characteristic-of-a-ring, subgroup-criteria, prime-number, integers-modulo-n, order-properties-of-reals, square-root-exists, rational-numbers-field, p-adic-numbers, local-solvability, ternary-form-with-unit-coefficients, local-global-for-ternary-diagonal-forms]
proof: full
sources:
  - ref: hasse-principle-blueprint
    loc: "Hilbert symbol over a field, Definition, blueprint/src/hilbert_symbol.tex:5–12"
    checked: original
    note: "출처는 체 k 의 모든 a, b 에서 정하며, a 나 b 가 0 이면 기호의 값을 0 으로 둔다. 이 항목은 0 이 아닌 a, b 에만 정한다. 출처는 체의 표수에 조건을 적지 않고, 이 항목은 표수가 2 가 아닌 체로 한정한다."
  - ref: hasse-principle-blueprint
    loc: "Basic properties of the Hilbert symbol, 두 Lemma 와 Proposition, blueprint/src/hilbert_symbol.tex:19–103"
    checked: original
    note: "(1)의 제곱에 관한 등식은 19–33줄의 Lemma, (3)의 (ii)는 37–60줄의 Lemma 에 있고, (1)의 대칭과 (2), (4), (5)는 62–103줄의 Proposition 에 있다. (6)의 등식은 353–354줄에서 a 가 소수인 경우에 쓴다. 출처는 (3)을 이차 확대 k(√b) 의 노름으로 말하고, b 가 제곱이면 k(√b) = k 이고 노름을 항등함수로 본다. 이 항목은 확대체를 쓰지 않고 z² − ax² 의 값의 집합으로 말하며, 곱에 닫혀 있다는 것을 등식 하나로 확인한다. 출처의 57줄은 b 가 제곱이 아닌 경우에 'then $x=0$, since otherwise $b$ would be a square' 라고 적는데, 이어지는 58줄이 x ≠ 0 을 쓰므로 x = 0 이면 b 가 제곱이 된다는 뜻으로 읽어야 한다. 예시 '값이 저절로 1 인 기호' 의 두 등식은 Proposition 의 (iv)를 숫자에 쓴 것이다."
  - ref: hasse-principle-blueprint
    loc: "Local Properties 의 첫 Theorem, blueprint/src/hilbert_symbol.tex:107–119"
    checked: original
    note: "(7)의 진술과 증명이다. 출처의 증명은 둘 다 음수이면 ax² + by² ≤ 0 이라는 것을 적는다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.2 Legendre and Hilbert symbols, Definition 13 과 그 앞뒤의 식, p.9; 성질 2, Remark 15, p.10"
    checked: original
    note: "출처는 0 이 아닌 정수 a, b 와 소수 p 에 대하여 p진수체에서의 기호 (a, b)_p 를 정하고, 대칭, (a², b)_p = 1, (a, −a)_p = 1, (a, 1 − a)_p = 1 을 해를 하나씩 들어 보인다. (5)는 10쪽의 성질 2 에 있다. 같은 쪽에서 정수해가 있으면 모든 소수에서 기호가 1 이라고 적는데, (8)의 (ii)와 같은 생각이다. (7)에 해당하는 것은 Remark 15 가 a, b 가운데 하나라도 양수이면 (a, b)_∞ = 1 이라는 꼴로 적는다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "hilbertSym, HasseMinkowski/HilbertSymbol/Defs.lean:23–26; hilbertSym_eq_one_iff_isNorm, HilbertSymbol/Norm.lean:48–76; hilbertSym_real_eq, HilbertSymbol/Real.lean:27–57; hilbertSym_mul_square_eq, HilbertSymbol/Padic.lean:59–111; hilbertSym_five_five, HilbertSymbol/Two.lean:368–370"
    checked: original
    note: "정의와 (1)의 제곱에 관한 등식, (7)의 형식 증명이다. 정의는 a 나 b 가 0 이면 0 으로 둔다. (3)의 (ii)에 해당하는 것은 b 가 제곱이 아닐 때 a 가 이차 대수 k(√b) 의 노름이라는 꼴로 증명한다. hilbertSym_five_five 는 ℚ₂ 에서 (5, 5) = 1 을 해로 보이는데, 예시 '같은 수 둘' 과 5·1² + 5·2² = 5² 이라는 같은 등식을 쓴다."
  - ref: schulze-pillot-quadratic-forms
    loc: "7.1절 Quaternion algebras and Brauer group, Lemma 7.12, p.86; Remark 7.8, p.85; 7.4절, Lemma 7.30, p.93–94"
    checked: original
    note: "Lemma 7.12 는 (1), (2), (6)을 표수가 2 가 아닌 체의 사원수 대수 (a, b)_F 의 동형으로 적는다. Lemma 7.30 이 국소체에서 그 대수의 류를 힐베르트 기호와 같은 것으로 본다. 예시 '원소가 p 개인 체' 는 유한체 위의 사원수 대수가 행렬환뿐이라는 Remark 7.8 과 같은 사실이다."
  - ref: liu-mcosker-legendre
    loc: "2 Hasse invariant and Jacobi symbol, 힐베르트 기호의 정의와 Lemma 2.1, p.3"
    checked: original
    note: "출처는 0 이 아닌 정수 m, n 에 대하여 mx² + ny² = 1 이 p진수해를 가지는지로 기호를 정한다. 이 항목의 방정식에서 z = 1 로 맞춘 꼴이다. 실수에서의 값 (7)도 같은 쪽에 있고, (1)과 (6)은 Lemma 2.1 에 증명 없이 적혀 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$K$가 [[characteristic-of-a-ring|표수]]가 $2$가 아닌 [[field|체]]라 하자. $0$이 아닌 $K$의 원소 전체의 군을 $K^{\times}$로 쓴다. $c \in K^{\times}$가 **제곱**이라는 것은 $c = s^2$인 $s \in K$가 있다는 뜻이다. 이때 $s \ne 0$이다.

**힐베르트 기호.** $a, b \in K^{\times}$라 하자. 방정식
$$
ax^2 + by^2 = z^2
$$
을 만족하고 $(0, 0, 0)$이 아닌 $K$의 원소의 순서쌍 $(x, y, z)$가 있으면 $(a, b)_K = 1$, 없으면 $(a, b)_K = -1$로 정한다. 이 정수를 체 $K$에서 $a$와 $b$의 **힐베르트 기호**(Hilbert symbol)라 한다.

$K = \mathbb{R}$이면 $(a, b)_{\mathbb{R}}$로 쓴다. $p$가 [[prime-number|소수]]이고 $K$가 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이면 $(a, b)_{\mathbb{Q}_p}$를 줄여 $(a, b)_p$로 쓴다. $a$나 $b$의 자리에 $0$이 아닌 유리수가 오면 $K$에서 읽는다. 괄호만으로는 순서쌍이나 열린구간과 헷갈릴 수 있으므로, 아래첨자를 생략하지 않고 "힐베르트 기호"라고 함께 적는다.

**값의 집합.** $a \in K^{\times}$에 대하여
$$
\begin{aligned}
&\mathsf{N}_K(a) \\
&= \{z^2 - ax^2 : x, z \in K\} - \{0\}
\end{aligned}
$$
으로 쓴다.

다음이 성립한다. 아래에서 $a$, $b$, $c$, $d$는 $K^{\times}$의 원소이다.

1. (대칭과 제곱) $(a, b)_K = (b, a)_K$이고 $(ac^2, bd^2)_K = (a, b)_K$이다.
2. (값이 $1$인 경우)
   - (i) $a$가 제곱이면 $(a, b)_K = 1$이다. 특히 $(1, b)_K = 1$이다.
   - (ii) $(a, -a)_K = 1$이다.
   - (iii) $a \ne 1$이면 $(a, 1 - a)_K = 1$이다.
3. (값의 군)
   - (i) $\mathsf{N}_K(a)$는 $K^{\times}$의 [[subgroup|부분군]]이고, $K^{\times}$의 제곱을 모두 포함한다.
   - (ii) $(a, b)_K = 1$인 것은 정확히 $b \in \mathsf{N}_K(a)$일 때이다.
   - (iii) $a$가 제곱이면 $\mathsf{N}_K(a) = K^{\times}$이다.
4. (값이 $1$인 인수 지우기) $(a, b)_K = 1$이면 모든 $c$에 대하여 $(a, bc)_K = (a, c)_K$이다.
5. $(a, b)_K = (a, -ab)_K$이다.
6. $(a, a)_K = (a, -1)_K$이다.
7. (실수) $K = \mathbb{R}$일 때, $(a, b)_{\mathbb{R}} = -1$인 것은 정확히 $a < 0$이고 $b < 0$일 때이다.
8. (유리수 계수) $a$, $b$가 $0$이 아닌 유리수이고 $K$가 [[rational-numbers-field|유리수체]] $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{Q}_p$ 가운데 하나라 하자.
   - (i) $(a, b)_K = 1$인 것은 정확히 방정식 $ax^2 + by^2 - z^2 = 0$이 [[local-solvability|국소에서 풀린다는 것]]의 뜻으로 $K$에서 풀릴 때이다.
   - (ii) $(a, b)_{\mathbb{Q}} = 1$이면 $(a, b)_{\mathbb{R}} = 1$이고 모든 소수 $p$에서 $(a, b)_p = 1$이다.
:::

:::english
Let $K$ be a field whose characteristic is not $2$, and let $K^{\times}$ be the group of its nonzero elements. An element $c \in K^{\times}$ is a **square** if $c = s^2$ for some $s \in K$; then $s \ne 0$.

**Hilbert symbol.** Let $a, b \in K^{\times}$. Put $(a, b)_K = 1$ if the equation $ax^2 + by^2 = z^2$ has a solution $(x, y, z)$ in $K$ other than $(0, 0, 0)$, and $(a, b)_K = -1$ otherwise. This integer is the Hilbert symbol of $a$ and $b$ in $K$. We write $(a, b)_{\mathbb{R}}$ if $K = \mathbb{R}$ and $(a, b)_p$ if $K = \mathbb{Q}_p$. Nonzero rational numbers in place of $a$ or $b$ are read in $K$.

**Set of values.** For $a \in K^{\times}$ write $\mathsf{N}_K(a) = \{z^2 - ax^2 : x, z \in K\} - \{0\}$.

The following hold for $a, b, c, d \in K^{\times}$.

1. (Symmetry and squares) $(a, b)_K = (b, a)_K$ and $(ac^2, bd^2)_K = (a, b)_K$.
2. (Cases with value $1$)
   - (i) If $a$ is a square, then $(a, b)_K = 1$. In particular $(1, b)_K = 1$.
   - (ii) $(a, -a)_K = 1$.
   - (iii) If $a \ne 1$, then $(a, 1 - a)_K = 1$.
3. (The group of values)
   - (i) $\mathsf{N}_K(a)$ is a subgroup of $K^{\times}$ and contains all squares of $K^{\times}$.
   - (ii) $(a, b)_K = 1$ exactly when $b \in \mathsf{N}_K(a)$.
   - (iii) If $a$ is a square, then $\mathsf{N}_K(a) = K^{\times}$.
4. (Removing a factor of value $1$) If $(a, b)_K = 1$, then $(a, bc)_K = (a, c)_K$ for every $c$.
5. $(a, b)_K = (a, -ab)_K$.
6. $(a, a)_K = (a, -1)_K$.
7. (Real numbers) For $K = \mathbb{R}$, $(a, b)_{\mathbb{R}} = -1$ exactly when $a < 0$ and $b < 0$.
8. (Rational coefficients) Let $a$ and $b$ be nonzero rational numbers and let $K$ be one of $\mathbb{Q}$, $\mathbb{R}$, $\mathbb{Q}_p$.
   - (i) $(a, b)_K = 1$ exactly when the equation $ax^2 + by^2 - z^2 = 0$ is solvable in $K$ in the sense of the entry on local solvability.
   - (ii) If $(a, b)_{\mathbb{Q}} = 1$, then $(a, b)_{\mathbb{R}} = 1$ and $(a, b)_p = 1$ for every prime $p$.
:::

## 직관

방정식 $ax^2 + by^2 = z^2$이 풀리는지는 예나 아니요로 답하는 물음입니다. 힐베르트 기호는 그 답을 $1$과 $-1$로 적은 것입니다. 참과 거짓 대신 부호를 쓰는 까닭은 곱하기 위해서입니다. 르장드르 기호가 "법 $p$로 제곱인가"라는 물음의 답을 부호로 적어 곱셈적인 수로 만든 것과 같은 생각입니다.

(3)이 이 항목의 중심입니다. $a$를 고정하고 $b$를 움직이면, 기호가 $1$이 되는 $b$들은 아무렇게나 흩어져 있지 않고 군을 이룹니다. 두 값 $z^2 - ax^2$과 $z'^2 - ax'^2$을 곱하면 다시 같은 꼴이 되기 때문입니다. $a = -1$이면 이것은 두 제곱의 합끼리 곱하면 다시 두 제곱의 합이 된다는 등식입니다. 부분군에 드는 원소를 곱해도 부분군에 드는지는 바뀌지 않으므로, 기호의 값이 $1$인 인수는 (4)처럼 지울 수 있습니다.

(4)는 기호가 곱셈적이라는 말보다 약합니다. $(a, b)_K$와 $(a, c)_K$가 둘 다 $-1$일 때 $(a, bc)_K$가 얼마인지는 말하지 않습니다. 그 답은 체에 따라 따로 따져야 합니다.

유리수 $a$, $b$에서는 $\mathbb{R}$의 기호와 소수마다 하나씩 있는 $\mathbb{Q}_p$의 기호를 모두 생각할 수 있습니다. (8)의 (ii)는 유리수해가 있으면 이 기호들이 모두 $1$이라는 것이고, 그 역도 참입니다. [[local-global-for-ternary-diagonal-forms|세 변수 대각형의 국소–대역 원리]]의 (1)이 바로 그 말입니다.

## 성질의 증명

:::proof
**(1)의 증명.** $(x, y, z)$가 $ax^2 + by^2 = z^2$의 해이면 $(y, x, z)$는 $bx^2 + ay^2 = z^2$의 해이고, 하나가 $(0, 0, 0)$이 아니면 다른 하나도 그렇다. 따라서 $(a, b)_K = (b, a)_K$이다. $(x, y, z)$가 $ac^2x^2 + bd^2y^2 = z^2$의 해이면 $(cx, dy, z)$는 $ax^2 + by^2 = z^2$의 해이고, 거꾸로 $(x, y, z)$가 뒤 방정식의 해이면 $(c^{-1}x, d^{-1}y, z)$는 앞 방정식의 해이다. $c \ne 0$이고 $d \ne 0$이므로 $(0, 0, 0)$이 아닌 해는 $(0, 0, 0)$이 아닌 해로 간다.

**(2)의 증명.** (i) $a = s^2$이면 $a \cdot 1^2 + b \cdot 0^2 = s^2$이므로 $(1, 0, s)$가 해이다. $1 = 1^2$은 제곱이다. (ii) $a \cdot 1^2 + (-a) \cdot 1^2 = 0^2$이므로 $(1, 1, 0)$이 해이다. (iii) $1 - a \in K^{\times}$이고 $a \cdot 1^2 + (1 - a) \cdot 1^2 = 1^2$이므로 $(1, 1, 1)$이 해이다.

**(3)의 증명.** (i) $s \in K^{\times}$이면 $s^2 = s^2 - a \cdot 0^2$이므로 제곱은 모두 $\mathsf{N}_K(a)$에 든다. 특히 $1 \in \mathsf{N}_K(a)$이다. $m = z^2 - ax^2$과 $m' = z'^2 - ax'^2$이 $\mathsf{N}_K(a)$의 원소이면
$$
\begin{aligned}
mm' &= (zz' + axx')^2 \\
&\quad - a(zx' + xz')^2
\end{aligned}
$$
이다. 오른쪽을 펼치면 $2azz'xx'$이 지워지고 $z^2z'^2 + a^2x^2x'^2 - az^2x'^2 - ax^2z'^2$이 남는데, 이것이 $mm'$이다. $mm' \ne 0$이므로 $mm' \in \mathsf{N}_K(a)$이다. 또
$$
m^{-1} = \frac{m}{m^2} = \Bigl(\frac{z}{m}\Bigr)^2 - a\Bigl(\frac{x}{m}\Bigr)^2
$$
이므로 $m^{-1} \in \mathsf{N}_K(a)$이다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $\mathsf{N}_K(a)$는 $K^{\times}$의 부분군이다.

(iii) $a = s^2$이고 $s \in K^{\times}$라 하자. [[characteristic-of-a-ring|환의 표수]]의 (6)에 의해 $K$에서 $2 \ne 0$이다. $c \in K^{\times}$에 대하여 $z = \dfrac{c + 1}{2}$, $x = \dfrac{c - 1}{2s}$로 두면
$$
\begin{aligned}
z^2 - ax^2 &= \frac{(c + 1)^2 - (c - 1)^2}{4} \\
&= c
\end{aligned}
$$
이므로 $c \in \mathsf{N}_K(a)$이다.

(ii) $b \in \mathsf{N}_K(a)$이면 $b = z^2 - ax^2$인 $x$, $z$가 있고, $ax^2 + b \cdot 1^2 = z^2$이므로 $(x, 1, z)$가 $(0, 0, 0)$이 아닌 해이다. 거꾸로 $(x, y, z) \ne (0, 0, 0)$이 $ax^2 + by^2 = z^2$을 만족한다고 하자. $y \ne 0$이면 $b = (z/y)^2 - a(x/y)^2 \in \mathsf{N}_K(a)$이다. $y = 0$이면 $ax^2 = z^2$이다. $x = 0$이면 $z = 0$이 되어 해가 $(0, 0, 0)$이므로 $x \ne 0$이고, $a = (z/x)^2$은 제곱이다. 따라서 (iii)에 의해 $b \in K^{\times} = \mathsf{N}_K(a)$이다.

**(4)의 증명.** (3)의 (ii)에 의해 $b \in \mathsf{N}_K(a)$이다. $\mathsf{N}_K(a)$는 부분군이므로 $c \in \mathsf{N}_K(a)$이면 $bc \in \mathsf{N}_K(a)$이고, $bc \in \mathsf{N}_K(a)$이면 $c = b^{-1}(bc) \in \mathsf{N}_K(a)$이다. 다시 (3)의 (ii)를 쓰면 된다.

**(5), (6)의 증명.** (2)의 (ii)에 의해 $(a, -a)_K = 1$이므로 (4)에서 $(a, -ab)_K = (a, b)_K$이다. $b = a$로 두고 (1)을 쓰면 $(a, a)_K = (a, -a^2)_K = (a, -1)_K$이다.

**(7)의 증명.** 양수는 실수의 제곱이다([[square-root-exists|제곱근의 존재]]). 따라서 $a > 0$이면 (2)의 (i)에 의해, $b > 0$이면 (1)까지 써서 $(a, b)_{\mathbb{R}} = 1$이다. $a < 0$이고 $b < 0$이라 하자. $ax^2 + by^2 = z^2$이면 $ax^2 \le 0$, $by^2 \le 0$, $z^2 \ge 0$이므로 세 수가 모두 $0$이고, $x = y = z = 0$이다. 곧 $(0, 0, 0)$이 아닌 해가 없다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다.

**(8)의 증명.** $a$, $b$, $-1$은 $0$이 아닌 유리수이고, 국소에서 풀린다는 것의 (가)에서 지수가 모두 $2$이고 계수가 $a$, $b$, $-1$인 방정식이 풀린다는 말은 $ax^2 + by^2 = z^2$이 $(0, 0, 0)$이 아닌 해를 갖는다는 말이다. 이것이 (i)이다. (ii)는 (i)과 국소에서 풀린다는 것의 (1)에서 나온다.
:::

## 예시와 반례

:::example[값이 저절로 1 인 기호]
$\mathbb{Q}$에서 $1 - 6 = -5$이므로 (2)의 (iii)에 의해 $(6, -5)_{\mathbb{Q}} = 1$입니다. $6 \cdot 1^2 - 5 \cdot 1^2 = 1^2$이 그 해입니다. (8)의 (ii)에 의해 $(6, -5)_{\mathbb{R}} = 1$이고 모든 소수 $p$에서 $(6, -5)_p = 1$입니다. $p = 2$, $3$, $5$에서 따로 계산할 필요가 없습니다.

$1 - 3 = -2$이므로 $(3, -2)_{\mathbb{Q}} = 1$이고, $(3, -3)_{\mathbb{Q}} = 1$입니다. (4)에 의해 $(3, 6)_{\mathbb{Q}} = (3, -2)_{\mathbb{Q}} = 1$이고, 실제로 $3 + 6 = 3^2$입니다.
:::

:::example[같은 수 둘]
(6)에 의해 $(5, 5)_{\mathbb{Q}} = (5, -1)_{\mathbb{Q}}$입니다. $5 \cdot 1^2 - 1^2 = 2^2$이므로 값은 $1$입니다. $5x^2 + 5y^2 = z^2$의 해를 직접 찾으면 $(1, 2, 5)$가 있습니다.
:::

:::example[y 가 0 인 해에서 y 가 1 인 해로]
$(4, 3)_{\mathbb{Q}} = 1$입니다. $4x^2 + 3y^2 = z^2$의 해로 $(1, 0, 2)$가 바로 보이지만 이것은 $3$에 대해 아무것도 말해 주지 않습니다. (3)의 (iii)의 식에 $s = 2$, $c = 3$을 넣으면 $z = 2$, $x = \dfrac{1}{2}$이고
$$
3 = 2^2 - 4 \cdot \Bigl(\frac{1}{2}\Bigr)^2
$$
입니다. 그래서 $\bigl(\frac{1}{2}, 1, 2\bigr)$도 해입니다.
:::

:::example[원소가 p 개인 체]
$p$가 홀수인 소수이고 $K$가 [[integers-modulo-n|법 p의 정수]]의 체 $\mathbb{Z}_p$라 합시다. [[ternary-form-with-unit-coefficients|가역원을 계수로 갖는 세 변수 대각형]]의 (1)에 의해 $ax^2 + by^2 = [1]$인 $x$, $y$가 늘 있으므로, 모든 $a, b \in K^{\times}$에서 $(a, b)_K = 1$입니다. 이 체에서는 힐베르트 기호가 아무것도 구별하지 못합니다.
:::

:::counterexample[a 도 b 도 제곱이 아닌데 값이 1 인 기호]
(2)의 (i)의 역은 참이 아닙니다. $2$와 $-1$은 $\mathbb{Q}$의 제곱이 아니지만 $2 \cdot 1^2 - 1 \cdot 1^2 = 1^2$이므로 $(2, -1)_{\mathbb{Q}} = 1$입니다.
:::

:::counterexample[계수가 0 인 방정식]
$b = 0$이면 $ax^2 + 0 \cdot y^2 = z^2$은 $a$가 무엇이든 해 $(0, 1, 0)$을 갖습니다. $(0, 0, 0)$이 아닌 해가 있다는 말이 $a$에 대해 아무것도 알려 주지 않으므로, 기호는 $0$이 아닌 $a$, $b$에만 정합니다.
:::

## 확인 질문

:::check[$(-1, 5)_{\mathbb{Q}} = 1$이라는 것은 $5$에 대한 어떤 말인가?]
(3)의 (ii)에 의해 $5 \in \mathsf{N}_{\mathbb{Q}}(-1)$, 곧 $5 = z^2 + x^2$인 유리수 $x$, $z$가 있다는 말입니다. $5 = 2^2 + 1^2$이므로 참입니다.
:::

:::check[$(a, b)_K = 1$이고 $(a, c)_K = -1$이면 $(a, bc)_K$는 얼마인가?]
(4)에 의해 $(a, bc)_K = (a, c)_K = -1$입니다. 두 기호 가운데 하나라도 $1$이면 어느 체에서나 $(a, bc)_K = (a, b)_K (a, c)_K$입니다.
:::

:::check[표수가 2 가 아니라는 가정은 증명의 어디에서 쓰이는가?]
(3)의 (iii)에서 $2$로 나눌 때입니다. (3)의 (ii)의 증명에서 $y = 0$인 경우가 (iii)에 기대고, (4), (5), (6)이 (3)의 (ii)에 기댑니다. (1)과 (2)의 증명은 이 가정을 쓰지 않습니다.
:::
