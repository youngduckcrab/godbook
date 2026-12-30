---
title: 로트슈타인–트레거 정리
title_en: Rothstein–Trager Theorem
aliases: [로트슈타인–트레거 종결식, 로트슈타인-트레거 정리, Rothstein–Trager resultant, Rothstein–Trager theorem]
kind: theorem
field: field-theory
msc: ["12H05", "68W30"]
level: undergrad
summary: 분모에 제곱 인수가 없는 유리함수의 유수들은 분모와 분자, 분모의 미분으로 만든 종결식의 근이다. 그 종결식이 분해되는 체가 바로 유리함수를 유리함수의 미분과 로그 미분의 일차결합으로 쓸 수 있는 상수체이며, 로그에 들어가는 다항식은 최대공약원으로 구한다.
requires: [field, characteristic-of-a-ring, extension-field, subfield, derivation-of-a-ring, differential-constants, derivations-on-a-rational-function-field, partial-fractions-over-a-field, order-at-an-irreducible-polynomial, hermite-reduction, rational-functions-with-elementary-form, sylvester-matrix-and-resultant, resultant-and-roots, splitting-field, squarefree-polynomial-test, coprime-polynomials-and-bezout, polynomial-ring, degree-of-a-polynomial, formal-derivative, evaluation-homomorphism]
proof: full
sources:
  - ref: chen-kauers-koutschan-creative-telescoping
    loc: "1.2절 Rational Integration: Ostrogradsky–Hermite reduction, 로트슈타인–트레거 종결식의 정의, Example 4, Theorem 5, Example 6, pp. 12–13"
    checked: original
    note: "출처는 종결식을 정의하고 Theorem 5 의 증명을 다른 문헌에 맡긴다. Theorem 5 는 대수적 폐포에서의 종결식의 근에 걸친 합으로 로그 부분을 적는다. 이 항목은 종결식을 근의 곱으로 써서 그 식을 증명하고, 대수적 폐포 대신 종결식이 분해되는 체를 쓰며, 더 작은 체에서는 그런 꼴이 없다는 방향을 (3)으로 함께 증명한다. 예시의 근은 무리수이지만 유수는 유리수인 경우는 Example 4 와 Example 6 의 1 의 1/(x³ + x) 와 같은 발상이고 유리함수가 다르다."
  - ref: barket-england-gerhard-elementary-integrable
    loc: "3.1절 The Rational Part, Definition 3 과 Theorem 3, pp. 8–9"
    checked: original
    note: "출처의 Theorem 3 은 같은 종결식의 근이 모두 상수인지로 초등함수로 적분되는지를 판정하는 정리를 인용한다. 이 항목은 유리함수체의 경우이고, 그때 종결식의 근은 언제나 상수체의 유한 확대에 있다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 p∤p' 의 가정이 빠졌던 직관을 고치고 유일성 증명의 끝 경우를 보충했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[characteristic-of-a-ring|표수]]가 $0$인 [[field|체]]라 하자. $k$를 [[subfield|부분체]]로 갖는 체 $F$마다 $F$ 위의 $z$의 [[derivations-on-a-rational-function-field|유리함수체]] $F(z)$에 $F$의 원소가 [[differential-constants|상수]]이고 $z' = 1$인 [[derivation-of-a-ring|미분]]을 주고, $k(z)$를 $F(z)$의 부분체로 본다. $k[z]$의 원소에 쓰는 다항식의 말은 [[partial-fractions-over-a-field|체 위의 부분분수 분해]]의 것이고, 유수 $\operatorname{res}_\alpha$는 [[rational-functions-with-elementary-form|유리함수의 유수와 로그 미분의 합]]의 것이며, $\gcd$는 모닉 최대공약원이다.

$D \in k[z]$가 모닉이고 제곱 인수가 없으며 $m = \deg D \ge 1$이라 하자. $A \in k[z]$는 $D$와 서로소이고 $\deg A < m$이라 하자($m \ge 1$이므로 $A \ne 0$이다). $D = d(z)$, $A = a(z)$인 $d, a \in k[X]$를 잡는다.

**로트슈타인–트레거 종결식.** $k[Y]$를 계수로 하는 다항식 $a - Y d' \in k[Y][X]$는 $0$이거나 $X$에 관한 차수가 $m - 1$ 이하이다. [[sylvester-matrix-and-resultant|종결식]]
$$
R(Y) = \mathfrak{R}_{m,m-1}\bigl(d,\ a - Y d'\bigr) \in k[Y]
$$
를 $\dfrac{A}{D}$의 **로트슈타인–트레거 종결식**(Rothstein–Trager resultant)이라 한다. $d'$은 [[formal-derivative|형식적 도함수]]이다.

다음이 성립한다.

1. (근은 유수이다) $k$가 체 $E$의 부분체이고 $d$가 $E$에서 [[splitting-field|분해되어]] $d = (X - \alpha_1) \cdots (X - \alpha_m)$이면
   $$
   R(Y) = \prod_{i=1}^{m} \bigl(a(\alpha_i) - d'(\alpha_i)\,Y\bigr)
   $$
   이다. $\deg R = m$이고, $R$은 $E$에서 분해되며, $E$ 안의 $R$의 근 전체는 유수 $\operatorname{res}_{\alpha_1}\bigl(\frac{A}{D}\bigr), \dots, \operatorname{res}_{\alpha_m}\bigl(\frac{A}{D}\bigr)$의 집합이다. $0$은 $R$의 근이 아니다.
2. (로그 미분의 합) $k$가 체 $F$의 부분체이고 $R$이 $F$에서 분해된다고 하자. $F$ 안의 $R$의 서로 다른 근을 $c_1, \dots, c_s$라 하고, $F[z]$에서 $u_j = \gcd(D, A - c_jD')$으로 두면, 모든 $u_j$의 차수는 $1$ 이상이고
   $$
   \begin{aligned}
   D &= u_1 \cdots u_s, \\
   \frac{A}{D} &= \sum_{j=1}^{s} c_j\frac{u_j'}{u_j}
   \end{aligned}
   $$
   이다.
3. (더 작은 체에서는 안 된다) $k$가 체 $F$의 부분체이고, $c_1, \dots, c_r \in F$와 $v, u_1, \dots, u_r \in F(z)$($r \ge 0$, 모든 $u_i \ne 0$)가 $\dfrac{A}{D} = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$를 만족하면, $R$은 $F$에서 분해된다.
4. (판정) $f \in k(z)$의 [[hermite-reduction|에르미트 환원]]이 $f = g' + \dfrac{A}{D}$이고, $k$가 체 $F$의 부분체라 하자. $A \ne 0$이면 $\deg D \ge 1$이고 $\dfrac{A}{D}$의 로트슈타인–트레거 종결식 $R$이 정해진다. 다음 두 조건은 동치이다.
   - (i) $f = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$인 정수 $r \ge 0$과 $c_1, \dots, c_r \in F$와 $v, u_1, \dots, u_r \in F(z)$(모든 $u_i \ne 0$)가 있다.
   - (ii) $A = 0$이거나 $R$이 $F$에서 분해된다.

   (i)이 성립하는 $k$의 [[extension-field|유한 확대]] $F$가 있다.
:::

:::english
Let $k$ be a field of characteristic $0$. For every field $F$ having $k$ as a subfield, the field $F(z)$ of rational functions in $z$ over $F$ carries the derivation for which the elements of $F$ are constants and $z' = 1$, and $k(z)$ is regarded as a subfield of $F(z)$. The language of polynomials for elements of $k[z]$ is that of the item on partial fractions over a field, the residue $\operatorname{res}_\alpha$ is that of the item on residues of rational functions, and $\gcd$ is the monic greatest common divisor.

Let $D \in k[z]$ be monic and squarefree with $m = \deg D \ge 1$. Let $A \in k[z]$ be coprime to $D$ with $\deg A < m$ (since $m \ge 1$, $A \ne 0$). Take $d, a \in k[X]$ with $D = d(z)$ and $A = a(z)$.

**Rothstein–Trager resultant.** The polynomial $a - Y d' \in k[Y][X]$, with coefficients in $k[Y]$, is $0$ or has degree at most $m - 1$ in $X$. The resultant
$$
R(Y) = \mathfrak{R}_{m,m-1}\bigl(d,\ a - Y d'\bigr) \in k[Y]
$$
is called the **Rothstein–Trager resultant** of $\dfrac{A}{D}$. Here $d'$ is the formal derivative.

The following hold.

1. (The roots are the residues) If $k$ is a subfield of a field $E$ in which $d$ splits as $d = (X - \alpha_1) \cdots (X - \alpha_m)$, then
   $$
   R(Y) = \prod_{i=1}^{m} \bigl(a(\alpha_i) - d'(\alpha_i)\,Y\bigr).
   $$
   We have $\deg R = m$, $R$ splits in $E$, and the set of roots of $R$ in $E$ is the set of residues $\operatorname{res}_{\alpha_1}\bigl(\frac{A}{D}\bigr), \dots, \operatorname{res}_{\alpha_m}\bigl(\frac{A}{D}\bigr)$. The element $0$ is not a root of $R$.
2. (Sums of logarithmic derivatives) Let $k$ be a subfield of a field $F$ in which $R$ splits. Let $c_1, \dots, c_s$ be the distinct roots of $R$ in $F$ and put $u_j = \gcd(D, A - c_jD')$ in $F[z]$. Then every $u_j$ has degree at least $1$ and
   $$
   \begin{aligned}
   D &= u_1 \cdots u_s, \\
   \frac{A}{D} &= \sum_{j=1}^{s} c_j\frac{u_j'}{u_j}.
   \end{aligned}
   $$
3. (Smaller fields do not suffice) Let $k$ be a subfield of a field $F$. If $c_1, \dots, c_r \in F$ and $v, u_1, \dots, u_r \in F(z)$ ($r \ge 0$, every $u_i \ne 0$) satisfy $\dfrac{A}{D} = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$, then $R$ splits in $F$.
4. (Criterion) Let $f = g' + \dfrac{A}{D}$ be the Hermite reduction of $f \in k(z)$, and let $k$ be a subfield of a field $F$. If $A \ne 0$, then $\deg D \ge 1$ and the Rothstein–Trager resultant $R$ of $\dfrac{A}{D}$ is defined. The following two conditions are equivalent.
   - (i) There are an integer $r \ge 0$, elements $c_1, \dots, c_r \in F$ and $v, u_1, \dots, u_r \in F(z)$, with every $u_i \ne 0$, such that $f = v' + \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i}$.
   - (ii) $A = 0$ or $R$ splits in $F$.

   There is a finite extension $F$ of $k$ for which (i) holds.
:::

## 직관

분모 $D$의 근을 모두 알면 유수를 구해 $\frac{A}{D}$를 로그 미분의 합으로 쓸 수 있습니다. 하지만 근은 필요한 것보다 많은 정보일 때가 있습니다. $\frac{2z}{z^2 - 2}$에서 두 근 $\sqrt{2}$, $-\sqrt{2}$의 유수는 둘 다 $1$이고, 두 로그를 합치면 $\ln|z^2 - 2|$ 하나입니다. $\sqrt{2}$는 쓰지 않아도 됩니다. 정말 필요한 수는 근이 아니라 **유수**입니다.

유수 $c$는 $\frac{A(\alpha)}{D'(\alpha)}$이므로, $c$가 유수라는 것은 $D$와 $A - cD'$이 근 $\alpha$를 함께 갖는다는 것과 같습니다. 두 다항식이 근을 함께 갖는지는 종결식이 $0$인지로 압니다. 그래서 $c$를 변수 $Y$로 두고 종결식을 계산하면, 근을 구하지 않고도 유수들을 근으로 하는 다항식을 얻습니다. 유수가 $c$인 근들만 모은 다항식이 $\gcd(D, A - cD')$입니다.

(3)은 이것이 최선이라는 뜻입니다. 어떤 상수체에서 식을 쓰든 그 체는 유수를 모두 원소로 갖습니다.

## 증명

:::idea
$D$가 분해되는 체에서 종결식을 근의 곱으로 쓴다. 최대공약원은 체를 늘려도 바뀌지 않으므로 거기서 비교하면 된다.
:::

:::hint
$d = (X - \alpha_1) \cdots (X - \alpha_m)$이면 $d$와 $g$의 종결식은 $g(\alpha_1) \cdots g(\alpha_m)$입니다. $g = a - Yd'$으로 두세요.
:::

:::hint
(2)에서 $D$가 분해되는 큰 체에서 $\gcd(D, A - cD')$은 유수가 $c$인 근들의 일차식의 곱입니다.
:::

:::proof
$d$는 제곱 인수가 없으므로, $d$가 분해되는 체에서 $\alpha_1, \dots, \alpha_m$은 서로 다르고 $d'(\alpha_i) \ne 0$이다(유리함수의 유수와 로그 미분의 합의 (2)와 부분분수 분해의 (3)). $\gamma_i = \frac{a(\alpha_i)}{d'(\alpha_i)}$로 두면, [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수와 로그 미분]]의 (5)의 (ii)에 의해 $D' = d'(z)$이므로 $\gamma_i$는 $\alpha_i$에서의 $\frac{A}{D}$의 유수이고 $0$이 아니다.

**1.** $k[Y] \subseteq E[Y]$이고 종결식은 행렬식이므로 $R$을 $E[Y]$에서 계산해도 된다(실베스터 행렬과 종결식의 (5)). $E[Y]$는 정역이고 $d$의 최고차계수는 $1$이므로 [[resultant-and-roots|근으로 쓴 종결식]]의 (2)에 의해 $R(Y)$는 $a - Yd'$에 $X = \alpha_i$를 대입한 값 $a(\alpha_i) - d'(\alpha_i)Y$의 곱이다. $d'(\alpha_i) \ne 0$이므로
$$
\begin{aligned}
R(Y) &= (-1)^m\Bigl(\prod_{i=1}^{m} d'(\alpha_i)\Bigr) \\
&\quad \cdot \prod_{i=1}^{m} (Y - \gamma_i)
\end{aligned}
$$
이고 나머지 주장이 따른다.

**2.** 유리함수의 유수와 로그 미분의 합의 (2)를 체 $F$와 $d$에 쓰면, $F$를 부분체로 갖고 $d$가 분해되는 체 $E$가 있다. (1)과 [[splitting-field|분해체]]의 (5)에 의해 $E$ 안의 $R$의 근은 $c_1, \dots, c_s$이고 $\{\gamma_1, \dots, \gamma_m\} = \{c_1, \dots, c_s\}$이다.

$u_j$는 $F[z]$에서 $D$와 $A - c_jD'$을 나누는 모닉이고 $b_1D + b_2(A - c_jD')$($b_1, b_2 \in F[z]$) 꼴이다([[squarefree-polynomial-test|제곱 인수가 없는 다항식의 판정]]의 (1)의 (i)). 이 두 성질은 $E[z]$에서도 성립하므로, $E[z]$에서의 두 다항식의 모닉 최대공약원은 $u_j$를 나누고 $u_j$로 나누어떨어진다. 둘 다 모닉이므로 $u_j$는 $E[z]$에서의 모닉 최대공약원이기도 하다. $E[z]$에서 $D = \prod_{i=1}^{m} (z - \alpha_i)$이므로 같은 항목의 (2)의 (iv)에 의해 $u_j$는 $z - \alpha_i \mid A - c_jD'$인 $i$에 걸친 $z - \alpha_i$의 곱이다. 이 조건은 $a(\alpha_i) = c_jd'(\alpha_i)$, 곧 $\gamma_i = c_j$이다. $\gamma_i$마다 그것과 같은 $c_j$가 정확히 하나 있고 $c_j$마다 그런 $i$가 있으므로 $D = u_1 \cdots u_s$이고 모든 $u_j$의 차수는 $1$ 이상이다. 로그 미분은 곱을 합으로 바꾸므로([[derivation-of-a-ring|환의 미분]]의 (3)) $E(z)$에서
$$
\begin{aligned}
\sum_{j=1}^{s} c_j\frac{u_j'}{u_j} &= \sum_{i=1}^{m} \gamma_i\frac{(z - \alpha_i)'}{z - \alpha_i} \\
&= \frac{A}{D}
\end{aligned}
$$
이다. 둘째 등호는 유리함수의 유수와 로그 미분의 합의 (2)이다. 양 끝은 $F(z)$의 원소이므로 $F(z)$에서도 같다.

**3.** (2)와 같이 $F$를 부분체로 갖고 $d$가 분해되는 체 $E$를 잡자. 주어진 등식은 $E(z)$에서도 성립하고 $c_i \in F$이므로, 유리함수의 유수와 로그 미분의 합의 (4)에 의해 모든 $\gamma_i \in F$이다. (1)의 증명의 식에서 $R$은 $R$의 최고차계수와 $\prod_{i=1}^{m} (Y - \gamma_i)$의 곱이고, 최고차계수는 $k$에 속한다. 이 식은 $F[Y]$의 등식이므로 $R$은 $F$에서 분해된다.

**4.** $A \ne 0$이면 $\deg A < \deg D$이므로 $\deg D \ge 1$이다. $A \ne 0$일 때 (i)이 성립하면 $\frac{A}{D} = (v - g)' + \sum_{i=1}^{r} c_i\frac{u_i'}{u_i}$이므로 (3)에 의해 (ii)가 성립한다. 거꾸로 (ii)에서 $A = 0$이면 $v = g$, $r = 0$으로 두고, $R$이 $F$에서 분해되면 (2)의 식에 $g'$을 더하면 된다. $A \ne 0$이면 유리함수의 유수와 로그 미분의 합의 (2)에 의해 $d$가 분해되는 $k$의 유한 확대 $F$가 있고, (1)에 의해 $R$은 거기서 분해된다. $A = 0$이면 $F = k$이다.
:::

## 예시와 반례

:::example[근은 무리수이지만 유수는 유리수인 경우]
$\mathbb{Q}(z)$에서 $A = z^3 + 4z$, $D = (z^2 - 2)(z^2 + 1) = z^4 - z^2 - 2$라 합시다. $D' = 4z^3 - 2z$이고 근 $\alpha$에서의 유수는 $\dfrac{\alpha^3 + 4\alpha}{4\alpha^3 - 2\alpha} = \dfrac{\alpha^2 + 4}{4\alpha^2 - 2}$입니다. $\alpha^2 = 2$이면 $1$, $\alpha^2 = -1$이면 $-\dfrac{1}{2}$입니다. 따라서 (1)에 의해 $R$은 $(Y - 1)^2(2Y + 1)^2$에 $0$이 아닌 유리수를 곱한 것이고 $\mathbb{Q}$에서 분해됩니다. $u_1 = z^2 - 2$, $u_2 = z^2 + 1$이고
$$
\frac{A}{D} = \frac{(z^2 - 2)'}{z^2 - 2} - \frac{1}{2} \cdot \frac{(z^2 + 1)'}{z^2 + 1}
$$
입니다. $D$의 근은 $\mathbb{Q}$에 하나도 없지만 그 근을 쓰지 않는 식이 나왔습니다.
:::

:::example[분모가 일차식인 경우]
$D = z - \alpha$, $A = c \in k$, $c \ne 0$이면 $m = 1$이고 $R(Y) = \mathfrak{R}_{1,0}(X - \alpha, c - Y) = c - Y$입니다. 근은 $c$ 하나이고 $u_1 = \gcd(z - \alpha, 0) = z - \alpha$입니다.
:::

:::counterexample[종결식의 근 하나만 있어서는 안 된다]
$R$이 $F$에서 근을 갖는 것만으로는 (4)의 (i)이 성립하지 않습니다. $\mathbb{Q}(z)$에서 $\dfrac{1}{z} + \dfrac{1}{z^2 - 3}$을 봅시다. 유수는 $0$에서 $1$, $\sqrt{3}$에서 $\dfrac{1}{2\sqrt{3}}$, $-\sqrt{3}$에서 $-\dfrac{1}{2\sqrt{3}}$입니다. $R$은 $\mathbb{Q}$ 안에 근 $1$을 갖지만 $\mathbb{Q}$에서 분해되지 않으므로, 유리수를 계수로 하는 꼴은 없습니다.
:::

## 확인 질문

:::check[유수가 모두 같은 값 c 이면 (2)의 식은 어떻게 됩니까?]
$s = 1$이고 $u_1 = D$이므로 $\dfrac{A}{D} = c\dfrac{D'}{D}$입니다. 곧 $A = cD'$입니다.
:::

:::check[종결식 R 의 차수가 m 보다 작아질 수 있습니까?]
없습니다. $R$의 최고차계수는 $(-1)^m\prod_{i} d'(\alpha_i)$이고, $D$가 제곱 인수가 없으므로 $d'(\alpha_i)$는 모두 $0$이 아닙니다.
:::
