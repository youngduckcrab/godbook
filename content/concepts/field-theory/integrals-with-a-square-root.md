---
title: 제곱근이 든 식이 초등적으로 적분될 조건
title_en: When Q/√P Has an Elementary Integral
aliases: [제곱근이 든 적분의 판정, 다항식을 제곱근으로 나눈 식의 적분, elementary integrability of a polynomial over a square root]
kind: theorem
field: field-theory
msc: ["12H05", "26A09"]
level: undergrad
summary: P 가 제곱 인수가 없는 다항식이고 w 가 그 제곱근일 때, 무한대의 유수가 0 이면 Q/w 가 초등적으로 적분되는 것은 정확히 Q 가 b′P 와 bP′/2 의 합인 다항식 b 가 있을 때이고 원시함수는 bw 이다. 이 판정을 영역 위의 함수와 실함수로 옮긴다. 무한대의 유수에 관한 가정을 빼면 거짓이다.
requires: [square-root-field-of-a-polynomial, expansions-of-a-square-root-field, elements-without-poles-are-constant, derivation-of-a-ring, differential-constants, order-at-an-irreducible-polynomial, partial-fractions-over-a-field, rationally-independent-coefficients, liouville-theorem-on-elementary-integrals, elementary-antiderivatives-on-regions, elementary-function-on-a-region, field-of-meromorphic-functions, zero-derivative-on-a-region, complex-derivative, complex-field, complex-number, laurent-expansion-on-punctured-disk, residue, real-elementary-function, antiderivative-and-integral-of-power, interval, square-root-exists, real-power, chain-rule, derivative-rules, polynomials-and-polynomial-functions]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.3.3.2절, Abel's Theorem 의 증명, p. 10"
    checked: original
    note: "출처의 켤레를 쓰는 논법은 피적분함수가 밑체에 속할 때의 것이다. 이 항목의 Q/w 는 밑체에 속하지 않고 켤레가 −Q/w 이므로 평균을 내지 않고 a + bw 의 두 부분을 비교하며, 로그는 국소 전개의 유수로 없앤다."
  - ref: jaoui-kirby-integration-in-finite-terms
    loc: "5.1절, Example 5.4, p. 37; 5.2절, Corollary 5.7 의 증명, p. 40"
    checked: original
    note: "출처는 삼차식의 제곱근의 역수의 적분이 초등함수보다 넓은 함수족에 속할(exponentially algebraic) 조건을 Ritt 의 책을 인용해 적고, p. 40 에서 타원적분이 초등적인 것과 그 함수족에 속하는 것이 같다는 정리(Theorem A)를 쓴다. 이 항목은 그런 결론을 내는 데 쓸 판정을 다항식 b 에 관한 식으로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 기호 계산과 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathbb{C}(z)$, $P$, $d = \deg P \ge 1$과 $w$로 $P$의 제곱근을 붙인 체 $L$은 [[square-root-field-of-a-polynomial|다항식의 제곱근을 붙인 체]]의 것이다. 특히 $P$는 제곱 인수가 없다. 국소 전개 $\varphi$와 유수 $\operatorname{res}_\varphi$는 [[expansions-of-a-square-root-field|제곱근을 붙인 체의 국소 전개]], 초등적으로 적분된다는 말은 [[liouville-theorem-on-elementary-integrals|초등적분에 관한 리우빌 정리]]의 것이다. $\operatorname{Elem}(G)$는 [[elementary-function-on-a-region|영역 위의 초등함수]], 제한 $F|_{G_1}$은 [[field-of-meromorphic-functions|유리형 함수의 체]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 정칙함수는 [[complex-derivative|복소 미분]]의 것이고, 실함수의 [[antiderivative-and-integral-of-power|원시함수]]와 [[real-elementary-function|구간 위의 초등함수]]는 그 항목들의 것이다.

$Q \in \mathbb{C}[z]$, $Q \ne 0$이라 하자. $P'$과 $b'$은 다항식의 도함수이고 $L$에서의 미분과 같다.

**무한대의 유수에 관한 가정.** 무한대에서의 모든 국소 전개 $\varphi$에서 $\operatorname{res}_\varphi\Bigl(\dfrac{Q}{w}\Bigr) = 0$이라는 조건을 (R)이라 하자.

다음이 성립한다.

1. (**유수**)
   - (i) $\varphi$가 복소수 $\alpha$에서의 국소 전개이면 $\operatorname{res}_\varphi\Bigl(\dfrac{Q}{w}\Bigr) = 0$이다.
   - (ii) $d$가 홀수이면 (R)이 성립한다.
   - (iii) $d = 2m$이 짝수이고 $\deg Q \le m - 2$이면 (R)이 성립한다.
   - (iv) $d = 2m$이 짝수이고 $\varepsilon \in \{1, -1\}$이며 $P(-z) = P(z)$, $Q(-z) = \varepsilon Q(z)$, $\varepsilon(-1)^m = 1$이면 (R)이 성립한다.
2. (**판정**) (R)이 성립하면 다음 셋은 동치이다.
   - (가) $\dfrac{Q}{w}$는 $L$에서 초등적으로 적분된다.
   - (나) $v' = \dfrac{Q}{w}$인 $v \in L$이 있다.
   - (다) $Q = b'P + \dfrac{1}{2}bP'$인 $b \in \mathbb{C}[z]$가 있다.
3. (다항식 $b$) (R)과 관계없이, (다)의 $b$는 많아야 하나이다. (다)의 $b$가 있으면 $b \ne 0$이고 $(bw)' = \dfrac{Q}{w}$이며 $\deg Q = \deg b + d - 1$이다. 특히 $\deg Q < d - 1$이면 (다)의 $b$는 없다.
4. (영역 위에서) $G$가 비어 있지 않은 영역이고 $g : G \to \mathbb{C}$가 $g^2 = P$인 정칙함수라 하자. (R)이 성립하고 (다)의 $b$가 없으면, 비어 있지 않은 어떤 영역 $G_1 \subseteq G$에도 $F' = \dfrac{Q}{g}\Big|_{G_1}$인 $F \in \operatorname{Elem}(G_1)$이 없다.
5. (**실함수**) $P$와 $Q$의 계수가 모두 실수이고, $I$가 $\mathbb{R}$의 열린집합인 [[interval|구간]]이며 모든 $x \in I$에서 $P(x) > 0$이고, (R)이 성립한다고 하자. $x$에서의 값이 $\dfrac{Q(x)}{\sqrt{P(x)}}$인 함수 $I \to \mathbb{R}$가 $I$ 위의 초등함수인 원시함수를 갖는 것은 정확히 (다)의 $b$가 있을 때이다. 이때 $b$의 계수는 모두 실수이고, $x$에서의 값이 $b(x)\sqrt{P(x)}$인 함수가 원시함수이다.
:::

:::english
Let $\mathbb{C}(z)$, $P$, $d = \deg P \ge 1$ and the field $L$ obtained by adjoining the square root $w$ of $P$ be as before; in particular $P$ is squarefree. Let $Q \in \mathbb{C}[z]$, $Q \ne 0$. Here $P'$ and $b'$ are derivatives of polynomials, which agree with the derivation of $L$.

**The assumption on residues at infinity.** Let (R) be the condition that $\operatorname{res}_\varphi\Bigl(\dfrac{Q}{w}\Bigr) = 0$ for every local expansion $\varphi$ at infinity.

The following hold.

1. (Residues)
   - (i) If $\varphi$ is a local expansion at a complex number $\alpha$, then $\operatorname{res}_\varphi\Bigl(\dfrac{Q}{w}\Bigr) = 0$.
   - (ii) If $d$ is odd, then (R) holds.
   - (iii) If $d = 2m$ is even and $\deg Q \le m - 2$, then (R) holds.
   - (iv) If $d = 2m$ is even, $\varepsilon \in \{1, -1\}$, and $P(-z) = P(z)$, $Q(-z) = \varepsilon Q(z)$, $\varepsilon(-1)^m = 1$, then (R) holds.
2. (Criterion) If (R) holds, the following three are equivalent.
   - (a) $\dfrac{Q}{w}$ has an elementary integral over $L$.
   - (b) There is $v \in L$ with $v' = \dfrac{Q}{w}$.
   - (c) There is $b \in \mathbb{C}[z]$ with $Q = b'P + \dfrac{1}{2}bP'$.
3. (The polynomial $b$) Regardless of (R), there is at most one $b$ as in (c). If such a $b$ exists, then $b \ne 0$, $(bw)' = \dfrac{Q}{w}$ and $\deg Q = \deg b + d - 1$. In particular, if $\deg Q < d - 1$, there is no $b$ as in (c).
4. (On a region) Let $G$ be a nonempty region and $g : G \to \mathbb{C}$ a holomorphic function with $g^2 = P$. If (R) holds and there is no $b$ as in (c), then on no nonempty region $G_1 \subseteq G$ is there an $F \in \operatorname{Elem}(G_1)$ with $F' = \dfrac{Q}{g}\Big|_{G_1}$.
5. (Real functions) Suppose all coefficients of $P$ and $Q$ are real, $I$ is an interval that is an open subset of $\mathbb{R}$, $P(x) > 0$ for all $x \in I$, and (R) holds. The function $I \to \mathbb{R}$ with value $\dfrac{Q(x)}{\sqrt{P(x)}}$ at $x$ has an antiderivative that is an elementary function on $I$ if and only if there is a $b$ as in (c). In that case all coefficients of $b$ are real, and the function with value $b(x)\sqrt{P(x)}$ at $x$ is an antiderivative.
:::

## 직관

리우빌의 정리에 따르면 $\dfrac{Q}{\sqrt{P}}$의 초등적인 원시함수는 $z$와 $\sqrt{P}$로 된 식 하나와 그런 식의 로그 몇 개의 합입니다. 이 정리가 하는 일은 두 가지입니다. 먼저 유수가 모두 $0$이면 로그가 필요 없다는 것을 보입니다. 서로 지워지는 로그를 미리 합쳐 두면, 로그 안에 든 식의 영점이나 극에서는 유수가 나타나야 합니다. 유수가 나타나지 않으므로 그 식에는 영점도 극도 없고, 그런 식은 상수입니다.

로그가 사라지면 남는 것은 $\dfrac{Q}{\sqrt{P}} = (a + b\sqrt{P})'$이라는 식입니다. 유리함수 부분 $a$는 도움이 되지 않으므로 $b\sqrt{P}$만 남고, 미분해서 비교하면 $Q = b'P + \dfrac{1}{2}bP'$입니다. $b$에 분모가 있으면 미분할 때 분모가 더 나빠져 $Q$가 다항식일 수 없습니다. 그래서 $b$는 다항식이고, 차수가 정해지므로 연립일차방정식을 풀어 있는지 없는지 확인할 수 있습니다.

무한대의 유수가 $0$이 아니면 로그가 정말로 필요할 수 있습니다. $\dfrac{1}{\sqrt{1 + x^2}}$이 그렇습니다.

## 증명

:::idea
로그 미분의 계수를 유리수 위에서 일차독립으로 고르면, 유수가 $0$이라는 것에서 로그 안의 원소의 차수가 모두 $0$이 되고 그 원소는 상수가 된다. 남은 $v = a + bw$에서 $w$의 계수를 비교하고 $b$의 극을 따진다.
:::

:::hint
$d$가 홀수일 때 무한대의 국소 전개에서 $s$를 $-s$로 바꾸면 $\varphi\Bigl(\dfrac{Q}{w}\Bigr)\varphi(z)'$은 어떻게 변합니까?
:::

:::hint
$P(\alpha) = 0$이고 $b$가 $\alpha$에서 위수 $k$인 극을 가지면, $b'P$와 $\dfrac{1}{2}bP'$의 $(z - \alpha)^{-k}$의 계수는 각각 무엇입니까?
:::

:::proof
**1의 (i).** $\operatorname{ord}_\varphi(Q) \ge 0$이고 $\nu$가 $\varphi(z)'$의 차수이면 국소 전개의 (5)에 의해 $\operatorname{ord}_\varphi\Bigl(\dfrac{Q}{w}\Bigr) + \nu \ge 0$이다. 그 항목의 (4)의 (iv)에 의해 유수는 $0$이다.

**1의 (iii).** 무한대에서 $\operatorname{ord}_\varphi(Q) = -\deg Q$이므로 $\operatorname{ord}_\varphi\Bigl(\dfrac{Q}{w}\Bigr) + \nu = m - 2 - \deg Q \ge 0$이다.

**짝함수의 유수.** $F \in \operatorname{Mer}(B(0, r))$이 $0$ 밖에서 정칙이고 $F(-s) = F(s)$이면 $F$의 $0$에서의 유수는 $0$이다. $F$의 로랑 전개에서 $s$를 $-s$로 바꾼 것도 $F$의 로랑 전개이므로, [[laurent-expansion-on-punctured-disk|한 점에서의 로랑 전개]]의 (6)에 의해 $s^{-1}$의 계수 $c$는 $c = -c$를 만족하기 때문이다.

**1의 (ii).** $\varphi$를 무한대에서의 국소 전개라 하자. $\varphi(z) = s^{-2}$, $\varphi(w) = s^{-d}g$이고 $g(s)^2 = P^\infty(s^2)$이다. $g(-s)^2 = g(s)^2$이므로 $\operatorname{Mer}(B(0, r))$에서 $g(-s)$는 $g(s)$이거나 $-g(s)$이고, $s = 0$에서의 값이 $0$이 아니므로 $g(-s) = g(s)$이다.
$$
\begin{aligned}
&\varphi\Bigl(\frac{Q}{w}\Bigr)\varphi(z)' \\
&\quad = Q(s^{-2}) \cdot \frac{s^d}{g(s)} \cdot \frac{-2}{s^3} \\
&\quad = -\frac{2s^{d-3}\,Q(s^{-2})}{g(s)}
\end{aligned}
$$
이고 $d - 3$은 짝수이므로 이 함수는 짝함수이다. 작은 공으로 제한하여 유수가 $0$임을 얻는다.

**1의 (iv).** $\varphi(z) = s^{-1}$, $\varphi(w) = s^{-m}g$이고 $g(s)^2 = P^\infty(s) = s^dP(s^{-1})$이다. $P(-z) = P(z)$이고 $d$가 짝수이므로 $P^\infty(-s) = P^\infty(s)$이고, (ii)에서와 같이 $g(-s) = g(s)$이다. $\varphi\Bigl(\dfrac{Q}{w}\Bigr)\varphi(z)' = -\dfrac{s^{m-2}\,Q(s^{-1})}{g(s)}$이고, $s$를 $-s$로 바꾸면 $(-1)^m\varepsilon = 1$배가 된다. 따라서 짝함수이고 유수는 $0$이다.

**3.** 다항식 $b \ne 0$의 차수를 $q$, 최고차계수를 $\beta$, $P$의 최고차계수를 $p$라 하자. $b'P + \dfrac{1}{2}bP'$에서 $z^{q+d-1}$의 계수는 $\Bigl(q + \dfrac{d}{2}\Bigr)\beta p \ne 0$이고 더 높은 차수의 항은 없다. 그러므로
$$
\deg\Bigl(b'P + \frac{1}{2}bP'\Bigr) = \deg b + d - 1
$$
이다. 이것이 차수의 식이다. $Q \ne 0$이므로 (다)의 $b$는 $0$이 아니다. $b$와 $b_1$이 (다)를 만족하면 $b - b_1$에 대한 같은 식은 $0$이므로 방금 본 것에 의해 $b - b_1 = 0$이다. 다항식의 제곱근을 붙인 체의 (3)에 의해
$$
(bw)' = \Bigl(b' + \frac{bP'}{2P}\Bigr)w = \frac{Q}{P}\,w = \frac{Q}{w}
$$
이다.

**2.** (다)이면 (3)에 의해 $v = bw$로 (나)가 성립하고, (나)이면 $r = 0$인 식으로 (가)가 성립한다.

(가)$\Rightarrow$(나). $\operatorname{Const}(L) = \mathbb{C}$이므로 $c_i \in \mathbb{C}$, $0$이 아닌 $u_i \in L$, $v \in L$로 $\dfrac{Q}{w} = \sum_{i=1}^{r} c_i\dfrac{u_i'}{u_i} + v'$이다. [[rationally-independent-coefficients|로그 미분의 합의 계수를 고르기]]의 (2)에 의해, 유리수 위에서 일차독립인 $\lambda_1, \dots, \lambda_n \in \mathbb{C}$와 $0$이 아닌 $y_1, \dots, y_n \in L$로
$$
\frac{Q}{w} = \sum_{j=1}^{n} \lambda_j\frac{y_j'}{y_j} + v'
$$
이다. $\varphi$를 아무 국소 전개라 하자. (1)의 (i)과 (R)에 의해 왼쪽의 유수는 $0$이고, 국소 전개의 (4)에 의해 오른쪽의 유수는 $\sum_{j=1}^{n} \operatorname{ord}_\varphi(y_j)\,\lambda_j$이다. 차수는 정수이고 $\lambda_j$들이 유리수 위에서 일차독립이므로 모든 $j$에서 $\operatorname{ord}_\varphi(y_j) = 0$이다. $\varphi$는 아무 국소 전개이므로 [[elements-without-poles-are-constant|극이 없는 원소는 상수이다]]의 (2)의 (i)에 의해 $y_j \in \mathbb{C}$이고 $y_j' = 0$이다. 따라서 $\dfrac{Q}{w} = v'$이다.

(나)$\Rightarrow$(다). $v = a + bw$, $a, b \in \mathbb{C}(z)$라 하자. $\dfrac{Q}{w} = \dfrac{Q}{P}\,w$이므로 다항식의 제곱근을 붙인 체의 (3)과 (1)에 의해 $a' = 0$이고
$$
b'P + \frac{1}{2}bP' = Q
$$
이다. $b$가 다항식임을 보이면 된다. $Q \ne 0$이므로 $b \ne 0$이다. $\alpha \in \mathbb{C}$이고 $\operatorname{ord}_\alpha(b) = -k$, $k \ge 1$이라 하고 모순을 얻자.

$P(\alpha) \ne 0$이면 [[order-at-an-irreducible-polynomial|기약 다항식에서의 차수]]의 (3)의 (ii)에 의해 $\operatorname{ord}_\alpha(b'P) = -k - 1$이고, $P' \ne 0$이므로 $\operatorname{ord}_\alpha(bP') \ge -k$이다. 합의 차수는 $-k - 1 < 0$이므로 합이 다항식 $Q$일 수 없다.

$P(\alpha) = 0$이면 $P = (z - \alpha)P_1$, $P_1(\alpha) \ne 0$이고 $b = (z - \alpha)^{-k}b_1$이며, $b_1$은 $\alpha$에서 극이 없고 $b_1(\alpha) \ne 0$이다.
$$
\begin{aligned}
b'P &= (z - \alpha)^{-k}\bigl(-kb_1P_1 \\
&\qquad + (z - \alpha)b_1'P_1\bigr), \\
\frac{1}{2}bP' &= (z - \alpha)^{-k}\Bigl(\frac{1}{2}b_1P_1 \\
&\qquad + \frac{1}{2}(z - \alpha)b_1P_1'\Bigr)
\end{aligned}
$$
이다. 더하고 $(z - \alpha)^k$을 곱하면, $\alpha$에서 극이 없는 $h$로
$$
\begin{aligned}
&(z - \alpha)^kQ \\
&\quad = \Bigl(\frac{1}{2} - k\Bigr)b_1P_1 + (z - \alpha)h
\end{aligned}
$$
이다. $\alpha$에서의 값을 비교하면 왼쪽은 $0$이고 오른쪽은 $\Bigl(\dfrac{1}{2} - k\Bigr)b_1(\alpha)P_1(\alpha) \ne 0$이므로 모순이다.

그러므로 $b$는 모든 $\alpha \in \mathbb{C}$에서 극이 없고, $\mathbb{C}[z]$의 모닉 기약인 원소는 $z - \alpha$의 꼴뿐이므로 기약 다항식에서의 차수의 (2)의 (i)에 의해 $b \in \mathbb{C}[z]$이다.

**4.** $K = \mathbb{C}(z)(g) \subseteq \operatorname{Elem}(G)$는 $g$로 $P$의 제곱근을 붙인 체이다(다항식의 제곱근을 붙인 체의 (6)). 그런 $G_1$과 $F$가 있으면 [[elementary-antiderivatives-on-regions|초등적인 원시함수의 꼴]]의 (1)에 의해 $\dfrac{Q}{g}$는 $K$에서 초등적으로 적분되고, (2)를 $L = K$, $w = g$에 쓰면 (다)의 $b$가 있다. $P$의 제곱근을 붙인 두 체 사이에는 $\mathbb{C}(z)$의 원소를 고정하고 제곱근을 제곱근으로 보내는 미분 동형사상이 있고, 그것과 합성하면 한 체의 국소 전개가 다른 체의 국소 전개가 되므로, (R)은 어느 체에서 말해도 같다.

**5.** (다)의 $b$가 있다고 하자. $b$의 계수를 [[complex-number|켤레 복소수]]로 바꾼 다항식을 $\bar{b}$라 하면, $P$와 $Q$의 계수가 실수이므로 $Q = \bar{b}'P + \dfrac{1}{2}\bar{b}P'$이고 (3)의 유일성에 의해 $\bar{b} = b$이다. 곧 $b$의 계수는 실수이다. $x \in I$에서 $\sqrt{P(x)} = P(x)^{1/2}$이므로([[real-power|양수의 실수 거듭제곱]]의 (3)과 (7), [[chain-rule|연쇄법칙]]) $\sqrt{P(x)}$의 도함수는 $\dfrac{P'(x)}{2\sqrt{P(x)}}$이고, [[derivative-rules|미분 규칙]]에 의해 $b(x)\sqrt{P(x)}$의 도함수는
$$
\begin{aligned}
&b'(x)\sqrt{P(x)} + \frac{b(x)P'(x)}{2\sqrt{P(x)}} \\
&\quad = \frac{Q(x)}{\sqrt{P(x)}}
\end{aligned}
$$
이다. 이 원시함수는 구간 위의 초등함수의 정의에 의해 $I$ 위의 초등함수이다.

거꾸로 $I$ 위의 초등함수인 원시함수가 있다고 하자. $c \in I$를 잡고, 다항식의 제곱근을 붙인 체의 (7)의 $r$과 $g$를 잡는다. $G = B(\iota(c), r)$, $K = \mathbb{C}(z)(g)$, $J = (c - r, c + r)$, $h = \dfrac{Q}{g} \in K$로 두자. $x \in J$이면 $\iota(x) \in G$이고 $g(\iota(x)) = \iota\bigl(\sqrt{P(x)}\bigr) \ne 0$이므로 $h$는 $\iota(x)$에서 정칙이며, [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (3)의 (v)에 의해 그 값은 $\dfrac{Q(x)}{\sqrt{P(x)}}$를 $\iota$로 옮긴 것이다. 초등적인 원시함수의 꼴의 (4)에 의해 $h$는 $K$에서 초등적으로 적분되고, (4)의 증명에서와 같이 (2)에 의해 (다)의 $b$가 있다.
:::

## 예시와 반례

:::example[차수가 1 이나 2 인 P]
$P = z$, $Q = 1$이면 $d = 1$이 홀수이므로 (R)이 성립합니다. $\deg b = 0 - 1 + 1 = 0$이고 $1 = \dfrac{1}{2}b$에서 $b = 2$입니다. 익숙한 $\bigl(2\sqrt{x}\bigr)' = \dfrac{1}{\sqrt{x}}$입니다.

$P = z^2 + 1$, $Q = z$이면 $m = 1$, $\varepsilon = -1$로 (1)의 (iv)가 (R)을 줍니다. $\deg b = 1 - 2 + 1 = 0$이고 $z = \dfrac{1}{2}b \cdot 2z$에서 $b = 1$입니다. 곧 $\bigl(\sqrt{1 + x^2}\bigr)' = \dfrac{x}{\sqrt{1 + x^2}}$입니다.
:::

:::example[미지의 계수로 b 를 찾기]
$P = z^4 + 1$, $Q = 3z^4 + 1$이면 $m = 2$, $\varepsilon = 1$로 (R)이 성립하고 $\deg b = 4 - 4 + 1 = 1$입니다. $b = \beta z + \gamma$를 넣으면
$$
\begin{aligned}
&b'P + \frac{1}{2}bP' \\
&\quad = \beta(z^4 + 1) + 2z^3(\beta z + \gamma) \\
&\quad = 3\beta z^4 + 2\gamma z^3 + \beta
\end{aligned}
$$
이므로 $\beta = 1$, $\gamma = 0$입니다. 원시함수는 $x\sqrt{1 + x^4}$입니다. $Q = z^4 + 1$이면 $3\beta = 1$과 $\beta = 1$이 맞지 않으므로 그런 $b$가 없습니다.
:::

:::counterexample[무한대의 유수가 0 이 아니면 판정이 틀릴 수 있다]
$P = z^2 + 1$, $Q = 1$이면 $\deg Q = 0 < d - 1 = 1$이므로 (다)의 $b$는 없습니다. 그런데 $u = z + w$에 대하여
$$
\begin{aligned}
\frac{u'}{u} &= \frac{1 + \frac{z}{w}}{z + w} \\
&= \frac{w + z}{w(z + w)} = \frac{1}{w}
\end{aligned}
$$
이므로 $\dfrac{1}{w}$는 $L$에서 초등적으로 적분됩니다. 무한대의 두 국소 전개에서 $\dfrac{1}{w}$의 유수가 $-1$과 $1$이어서 (R)이 성립하지 않는 경우입니다. 실함수로는 $\ln\bigl(x + \sqrt{1 + x^2}\bigr)$가 $\dfrac{1}{\sqrt{1 + x^2}}$의 원시함수입니다.
:::

## 확인 질문

:::check[deg P = 3 이고 Q = z 이면 Q/w 는 초등적으로 적분되는가?]
아닙니다. $d = 3$이 홀수이므로 (R)이 성립하고, $\deg Q = 1 < d - 1 = 2$이므로 (3)에 의해 (다)의 $b$가 없습니다. (2)에 의해 $\dfrac{z}{w}$는 $L$에서 초등적으로 적분되지 않습니다.
:::

:::check[증명에서 계수를 유리수 위에서 일차독립으로 바꾸지 않으면 무엇이 잘못되는가?]
유수가 $0$이라는 식 $\sum_i \operatorname{ord}_\varphi(u_i)\,c_i = 0$에서 차수가 모두 $0$이라고 말할 수 없습니다. 예를 들어 $c_1 = 1$, $c_2 = -1$이고 $u_1 = u_2 = z$이면 유수의 합은 언제나 $0$이지만 $u_1$은 상수가 아닙니다. 이런 로그는 서로 지워지므로 미리 합쳐 두어야 합니다.
:::
