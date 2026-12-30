---
title: 유리함수의 유수와 로그 미분의 합
title_en: Residues of Rational Functions and Sums of Logarithmic Derivatives
aliases: [유리함수의 유수, 대수적 유수, residue of a rational function, algebraic residue]
kind: theorem
field: field-theory
msc: ["12H05"]
level: undergrad
summary: 표수가 0 인 체 위의 유리함수의 유수를 부분분수로 정한다. 유리함수의 미분은 유수가 0 이고 로그 미분의 유수는 차수이다. 그래서 유리함수를 미분 하나와 로그 미분의 일차결합으로 쓰면 그 계수들이 유수를 정하고, 분모가 분해되는 체에서는 그런 꼴이 언제나 있다.
requires: [field, characteristic-of-a-ring, subfield, extension-field, derivation-of-a-ring, differential-constants, derivations-on-a-rational-function-field, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, hermite-reduction, splitting-field, evaluation-homomorphism, formal-derivative, squarefree-polynomial-test]
proof: full
sources:
  - ref: chen-kauers-koutschan-creative-telescoping
    loc: "1.2절 Rational Integration: Ostrogradsky–Hermite reduction, 로그 부분을 유수로 쓰는 문단과 Example 4, pp. 12–13"
    checked: original
    note: "출처는 제곱 인수가 없는 분모의 근마다 부분분수의 계수를 a(β)/b′(β) 로 적고 로그 부분의 계수로 삼는다. 이 항목은 분모가 분해되는 유한 확대에서 같은 식을 증명하고, 유수를 분모에 제곱 인수가 있는 유리함수에도 정하여 미분의 유수가 0 이고 로그 미분의 유수가 차수임을 증명한다. 예시의 같은 유리함수의 두 꼴은 Example 4 에서 켤레인 두 근의 로그를 하나로 묶는 것과 같은 발상이다."
  - ref: kumbhakar-srinivasan-liouville-theorem
    loc: "2절, Propositions 2.4–2.5, p. 6"
    checked: original
    note: "출처는 미분과 로그 미분의 일차결합으로 쓴 원소를 다룬다. 이 항목의 (3)과 (4)는 유리함수체에서 그 일차결합의 계수를 유수로 읽는 식이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 p∤p' 의 가정이 빠졌던 직관을 고치고 유일성 증명의 끝 경우를 보충했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$E$가 [[characteristic-of-a-ring|표수]]가 $0$인 [[field|체]]이고 $E(z)$가 $E$ 위의 $z$의 [[derivations-on-a-rational-function-field|유리함수체]]라 하자. $E$의 원소를 [[differential-constants|상수]]로 두고 $z' = 1$로 정한 미분으로 $E(z)$를 [[derivation-of-a-ring|미분체]]로 본다. $\alpha \in E$에서의 차수 $\operatorname{ord}_\alpha$와 극이 없다는 말은 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 것이고, $E[z]$의 원소에 쓰는 다항식의 말과 대입한 값 $A(\alpha)$는 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 것이다.

**유수.** $\alpha \in E$, $f \in E(z)$라 하자. 정수 $n \ge 0$과 $c_1, \dots, c_n \in E$와 $\alpha$에서 극이 없는 $h \in E(z)$가 있어
$$
f = \sum_{j=1}^{n} \frac{c_j}{(z - \alpha)^j} + h
$$
이다. $n = 0$이면 $c_1 = 0$으로 두면, $c_1$은 $f$와 $\alpha$로 하나로 정해진다. $c_1$을 $f$의 $\alpha$에서의 **유수**(residue)라 하고 $\operatorname{res}_\alpha(f)$로 쓴다.

다음이 성립한다. $f, g \in E(z)$이고 $\alpha, c \in E$이다.

1. (유수의 계산)
   - (i) $\operatorname{res}_\alpha(f + g) = \operatorname{res}_\alpha(f) + \operatorname{res}_\alpha(g)$이고 $\operatorname{res}_\alpha(cf) = c\operatorname{res}_\alpha(f)$이다. $f$가 $\alpha$에서 극이 없으면 $\operatorname{res}_\alpha(f) = 0$이다.
   - (ii) $\operatorname{res}_\alpha(f') = 0$이다.
   - (iii) $f \ne 0$이면 $\operatorname{res}_\alpha\Bigl(\dfrac{f'}{f}\Bigr) = \operatorname{ord}_\alpha(f) \cdot 1$이다.
   - (iv) $A, D \in E[z]$이고 $D(\alpha) = 0$, $D'(\alpha) \ne 0$이면 $\operatorname{res}_\alpha\Bigl(\dfrac{A}{D}\Bigr) = \dfrac{A(\alpha)}{D'(\alpha)}$이다.
2. (분모가 분해되는 체) $k$가 $E$의 [[subfield|부분체]]이고 $k(z)$가 $E(z)$의 부분체 $k(z)$라 하자. $D \in k[z]$가 모닉이고 제곱 인수가 없으며, $A \in k[z]$가 $0$이거나 $\deg A < \deg D$라 하자. $D = d(z)$인 $d \in k[X]$가 $E$에서 [[splitting-field|분해되고]] $d = (X - \alpha_1) \cdots (X - \alpha_m)$이라 하자. 그러면 $\alpha_1, \dots, \alpha_m$은 서로 다르고
   $$
   \begin{aligned}
   \frac{A}{D} &= \sum_{i=1}^{m} \gamma_i\frac{(z - \alpha_i)'}{z - \alpha_i}, \\
   \gamma_i &= \operatorname{res}_{\alpha_i}\Bigl(\frac{A}{D}\Bigr) = \frac{A(\alpha_i)}{D'(\alpha_i)}
   \end{aligned}
   $$
   이다. $A$와 $D$가 서로소이면 모든 $\gamma_i$가 $0$이 아니다. 표수가 $0$인 체 $k$와 영이 아닌 $d \in k[X]$에 대하여, $k$를 부분체로 갖고 $d$가 분해되는 $k$의 [[extension-field|유한 확대]]가 있다.
3. (로그 미분의 일차결합) $r \ge 0$이고 $c_1, \dots, c_r \in E$이며 $u_1, \dots, u_r, v \in E(z)$이고 모든 $u_i \ne 0$이라 하자. $f = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$이면 모든 $\alpha \in E$에서
   $$
   \operatorname{res}_\alpha(f) = \sum_{i=1}^{r} \operatorname{ord}_\alpha(u_i) \cdot c_i
   $$
   이다.
4. (작은 체의 계수) (3)에서 $c_1, \dots, c_r$이 모두 $E$의 부분체 $k$에 속하면, 모든 $\alpha \in E$에서 $\operatorname{res}_\alpha(f) \in k$이다. $u_i$와 $v$의 계수는 $k$에 속하지 않아도 된다.
:::

:::english
Let $E$ be a field of characteristic $0$ and $E(z)$ a field of rational functions in $z$ over $E$, regarded as a differential field in which the elements of $E$ are constants and $z' = 1$. The order $\operatorname{ord}_\alpha$ at $\alpha \in E$ and having no pole are those of the item on orders and logarithmic derivatives; the language of polynomials for elements of $E[z]$ and the value $A(\alpha)$ are those of the item on partial fractions over a field.

**Residues.** Let $\alpha \in E$ and $f \in E(z)$. There are an integer $n \ge 0$, elements $c_1, \dots, c_n \in E$ and $h \in E(z)$ without a pole at $\alpha$ such that
$$
f = \sum_{j=1}^{n} \frac{c_j}{(z - \alpha)^j} + h.
$$
With $c_1 = 0$ when $n = 0$, the element $c_1$ is determined by $f$ and $\alpha$. We call $c_1$ the **residue** of $f$ at $\alpha$ and write $\operatorname{res}_\alpha(f)$.

The following hold for $f, g \in E(z)$ and $\alpha, c \in E$.

1. (Computing residues)
   - (i) $\operatorname{res}_\alpha(f + g) = \operatorname{res}_\alpha(f) + \operatorname{res}_\alpha(g)$ and $\operatorname{res}_\alpha(cf) = c\operatorname{res}_\alpha(f)$. If $f$ has no pole at $\alpha$, then $\operatorname{res}_\alpha(f) = 0$.
   - (ii) $\operatorname{res}_\alpha(f') = 0$.
   - (iii) If $f \ne 0$, then $\operatorname{res}_\alpha\Bigl(\dfrac{f'}{f}\Bigr) = \operatorname{ord}_\alpha(f) \cdot 1$.
   - (iv) If $A, D \in E[z]$, $D(\alpha) = 0$ and $D'(\alpha) \ne 0$, then $\operatorname{res}_\alpha\Bigl(\dfrac{A}{D}\Bigr) = \dfrac{A(\alpha)}{D'(\alpha)}$.
2. (Fields in which the denominator splits) Let $k$ be a subfield of $E$ and $k(z)$ the subfield $k(z)$ of $E(z)$. Let $D \in k[z]$ be monic and squarefree, and let $A \in k[z]$ be $0$ or of degree less than $\deg D$. Suppose that $d \in k[X]$ with $D = d(z)$ splits in $E$ as $d = (X - \alpha_1) \cdots (X - \alpha_m)$. Then $\alpha_1, \dots, \alpha_m$ are distinct and
   $$
   \begin{aligned}
   \frac{A}{D} &= \sum_{i=1}^{m} \gamma_i\frac{(z - \alpha_i)'}{z - \alpha_i}, \\
   \gamma_i &= \operatorname{res}_{\alpha_i}\Bigl(\frac{A}{D}\Bigr) = \frac{A(\alpha_i)}{D'(\alpha_i)}.
   \end{aligned}
   $$
   If $A$ and $D$ are coprime, every $\gamma_i$ is nonzero. For a field $k$ of characteristic $0$ and a nonzero $d \in k[X]$ there is a finite extension of $k$, containing $k$ as a subfield, in which $d$ splits.
3. (Linear combinations of logarithmic derivatives) Let $r \ge 0$, $c_1, \dots, c_r \in E$, and $u_1, \dots, u_r, v \in E(z)$ with every $u_i \ne 0$. If $f = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$, then for every $\alpha \in E$
   $$
   \operatorname{res}_\alpha(f) = \sum_{i=1}^{r} \operatorname{ord}_\alpha(u_i) \cdot c_i.
   $$
4. (Coefficients in a smaller field) If in (3) all of $c_1, \dots, c_r$ belong to a subfield $k$ of $E$, then $\operatorname{res}_\alpha(f) \in k$ for every $\alpha \in E$. The coefficients of $u_i$ and $v$ need not belong to $k$.
:::

## 직관

$\frac{c_1}{x - \alpha}$은 적분하면 $c_1\ln|x - \alpha|$이고, $\frac{c_j}{(x - \alpha)^j}$($j \ge 2$)은 유리함수로 적분됩니다. 그러니 $\alpha$에서 로그가 얼마나 나오는지는 $\frac{1}{x - \alpha}$의 계수 하나가 정합니다. 그 계수가 유수입니다. 복소해석에서 원을 따라 적분해 얻는 수와 같은 역할을 하지만, 여기서는 부분분수의 계수로 정하므로 아무 체에서나 쓸 수 있습니다.

(2)와 (3)은 서로 반대 방향입니다. (2)는 분모의 근을 모두 붙이면 로그 미분의 일차결합으로 쓸 수 있다고 하고, (3)은 어떻게 쓰든 계수가 유수를 정한다고 합니다. 그래서 유수가 $k$ 밖에 있으면 $k$의 원소를 계수로 하는 식은 있을 수 없습니다. "아직 못 찾았다"가 아니라 "없다"고 말할 수 있는 까닭이 (4)입니다.

## 증명

:::idea
유수가 하나로 정해진다는 것과 (1)을 정의에서 보이면, (3)은 양변의 유수를 비교한 것이다.
:::

:::hint
$(z - \alpha)^{-j}$의 미분은 $-j(z - \alpha)^{-j-1}$입니다. $\dfrac{1}{z - \alpha}$의 항이 생길 수 있습니까?
:::

:::hint
로그 미분의 유수에는 기약 다항식에서의 차수의 (4)를 $p = z - \alpha$에 씁니다.
:::

:::proof
$p = z - \alpha$로 두자. $p$는 모닉 기약이고 $p' = 1$이므로 $p \nmid p'$이다.

**유수의 정의.** $f$의 분모를 모닉 기약 다항식의 거듭제곱의 곱으로 쓰고 부분분수 분해의 (2)를 쓰자. $p$가 분모를 나누면 분모가 $p^j$인 항들의 분자는 $0$이거나 차수가 $1$보다 작으므로 $E$의 원소이고, 나머지 항은 $p$에서 극이 없다. $p$가 분모를 나누지 않으면 $n = 0$, $h = f$이다. 따라서 그런 식이 있다.

두 식이 있으면 $0$인 항을 더해 $n$을 같게 할 수 있고, 두 식을 빼면 $\sum_{j=1}^{n} b_jp^{-j}$이 $p$에서 극이 없다. $b_j \ne 0$인 $j$가 있으면, 그 가운데 가장 큰 $j$에서 $\operatorname{ord}_\alpha(b_jp^{-j}) = -j$이고 나머지 항의 차수는 그보다 크므로 기약 다항식에서의 차수의 (1)의 (ii)에 의해 합의 차수는 $-j < 0$이다. 이것은 모순이다. 따라서 모든 $b_j = 0$이고 $c_1$은 하나로 정해진다.

**1.** (i) 두 식의 $n$을 같게 하여 더하고, 한 식에 $c$를 곱하면 된다. 극이 없으면 $n = 0$으로 쓸 수 있다.

(ii) $f = \sum_{j} c_jp^{-j} + h$이면 $c_j$가 상수이고 $p' = 1$이므로 $f' = \sum_{j} (-j) \cdot c_jp^{-j-1} + h'$이다. $h'$은 기약 다항식에서의 차수의 (3)의 (i)에 의해 $\alpha$에서 극이 없고, $p^{-1}$의 항이 없으므로 유수는 $0$이다.

(iii) 같은 항목의 (4)를 $r = 1$, $c_1 = 1$, $u_1 = f$에 쓰면 $\frac{f'}{f} = \frac{\operatorname{ord}_\alpha(f) \cdot 1}{p} + h$이고 $h$는 $\alpha$에서 극이 없다.

(iv) $D(\alpha) = 0$이므로 $D = pD_1$인 $D_1 \in E[z]$가 있다. $D' = D_1 + pD_1'$이므로 $D_1(\alpha) = D'(\alpha) \ne 0$이다. $A \cdot D_1(\alpha) - A(\alpha)D_1$에 $\alpha$를 대입하면 $0$이므로 이것은 $pM$, $M \in E[z]$이다. $pD_1D_1(\alpha)$로 나누면
$$
\frac{A}{D} = \frac{A(\alpha)}{D_1(\alpha)} \cdot \frac{1}{p} + \frac{M}{D_1(\alpha)D_1}
$$
이고, $p \nmid D_1$이므로 둘째 항은 $\alpha$에서 극이 없다.

**2.** 기약 다항식에서의 차수의 (5)의 (iii)을 $k$와 $k(z)$에 쓰면 $\alpha_1, \dots, \alpha_m$은 서로 다르다. 같은 항목의 (5)의 (ii)에 의해 $D' = d'(z)$이므로, 부분분수 분해의 (3)을 $E$에 쓰면 $\gamma_i = \frac{A(\alpha_i)}{D'(\alpha_i)}$로 둔 등식이 성립한다($(z - \alpha_i)' = 1$이다). (1)의 (iv)에 의해 $\gamma_i$는 유수이다. $A$와 $D$가 서로소이면 $u_1A + v_1D = 1$인 $u_1, v_1 \in k[z]$가 있고 $\alpha_i$를 대입하면 $A(\alpha_i) \ne 0$이다.

마지막 주장을 보이자. $\deg d = 0$이면 $E = k$이다. $\deg d \ge 1$이면 [[splitting-field|분해체]]의 (10)에 의해 체 $E_0$과 단사인 환 준동형 $\iota : k \to E_0$이 있어 $E_0$은 $\iota(k)$ 위에서 $d^{\iota}$의 분해체이고, 그 항목의 (6)의 (iii)에 의해 $\iota(k)$의 유한 확대이다. [[derivations-on-a-rational-function-field|유리함수체의 미분]]의 (2)에 의해 $k$를 부분체로 갖는 체 $E$와 모든 $a \in k$에서 $\sigma(\iota(a)) = a$인 환 동형사상 $\sigma : E_0 \to E$가 있다. $\sigma$는 $\iota(k)$를 $k$로 옮기므로 $\iota(k)$ 위의 $E_0$의 기저를 $k$ 위의 $E$의 기저로 옮기고, $E$는 $k$의 유한 확대이다. 분해체의 (5)를 $\sigma$에 쓰면 $d$는 $E$에서 분해된다.

**3.** (1)의 (i)–(iii)을 차례로 쓰면 된다.

**4.** $k$는 부분체이므로 $\operatorname{ord}_\alpha(u_i) \cdot c_i$는 모두 $k$에 속하고 그 합도 그렇다.
:::

## 예시와 반례

:::example[유수를 읽는 두 방법]
$f = \dfrac{z^2 + 1}{z^2(z - 1)} \in \mathbb{Q}(z)$의 부분분수 분해는 $-\dfrac{1}{z} - \dfrac{1}{z^2} + \dfrac{2}{z - 1}$입니다. 따라서 $\operatorname{res}_0(f) = -1$, $\operatorname{res}_1(f) = 2$이고 다른 곳에서는 $0$입니다. $1$에서는 $D = z^2(z - 1)$의 미분 $3z^2 - 2z$의 값이 $1$이므로 (1)의 (iv)로도 $\dfrac{2}{1} = 2$를 얻습니다. $0$에서는 $D'(0) = 0$이므로 (iv)를 쓸 수 없습니다.
:::

:::example[같은 유리함수의 두 꼴]
$\mathbb{R}(z)$에서
$$
\begin{aligned}
\frac{2z}{z^2 - 2} &= \frac{(z^2 - 2)'}{z^2 - 2} \\
&= \frac{(z - \sqrt{2})'}{z - \sqrt{2}} + \frac{(z + \sqrt{2})'}{z + \sqrt{2}}
\end{aligned}
$$
입니다. 두 꼴은 $u_i$가 다르지만, $\sqrt{2}$에서의 유수를 (3)으로 계산하면 둘 다 $1$입니다. 계수 $1$이 $\mathbb{Q}$에 속하므로 유수도 $\mathbb{Q}$에 속합니다.
:::

:::counterexample[유수가 모두 0 이라도 0 은 아니다]
$\dfrac{1}{z^2}$은 모든 점에서 유수가 $0$이지만 $0$이 아닙니다. 유수는 $\dfrac{1}{(z - \alpha)^j}$($j \ge 2$)의 계수를 보지 않습니다. $\dfrac{1}{z^2} = \Bigl(-\dfrac{1}{z}\Bigr)'$이므로 (1)의 (ii)와 맞습니다.
:::

## 확인 질문

:::check[유리함수 u 의 로그 미분을 유리함수 v 의 미분으로 쓸 수 있습니까?]
분모와 분자가 $E$에서 분해되는 $u$이면, $u$가 $E$의 원소일 때만 그렇습니다. $\dfrac{u'}{u} = v'$이면 (1)의 (ii)와 (iii)에 의해 모든 $\alpha \in E$에서 $\operatorname{ord}_\alpha(u) = 0$입니다. $u$는 $E$의 원소와 $z - \alpha$ 꼴의 거듭제곱의 곱이므로 $u \in E$입니다.
:::

:::check[분모가 z² − 1 이고 분자가 1 인 유리함수의 유수는 무엇입니까?]
$D' = 2z$이므로 $1$에서 $\dfrac{1}{2}$, $-1$에서 $-\dfrac{1}{2}$입니다. 그래서 $\dfrac{1}{z^2 - 1} = \dfrac{1}{2} \cdot \dfrac{(z - 1)'}{z - 1} - \dfrac{1}{2} \cdot \dfrac{(z + 1)'}{z + 1}$입니다.
:::
