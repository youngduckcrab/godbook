---
title: p진수체의 1의 거듭제곱근
title_en: Roots of Unity in the p-adic Numbers
aliases: [p진수의 1의 거듭제곱근, 타이히뮐러 대표, 1 가까이의 p진수의 거듭제곱, roots of unity in Q_p, Teichmüller representative]
kind: theorem
field: number-theory
msc: ["11S05", "11S99"]
level: undergrad
summary: "p진수체 안의 1 의 거듭제곱근을 모두 찾는다. p 가 2 이면 1 과 −1 뿐이고, p 가 홀수이면 정확히 p − 1 개이며 법 p 의 0 이 아닌 나머지마다 하나씩 있고 순환군을 이룬다. 1 가까이의 가역원을 거듭제곱할 때 1 에서 떨어진 거리가 어떻게 줄어드는지를 구해 증명하고, 가역원의 첫 자릿수를 대신하는 타이히뮐러 대표를 거듭제곱의 극한으로도 얻는다."
requires: [prime-number, strong-induction, p-adic-numbers, p-adic-integers, integers-modulo-n, group-of-units-modulo-n, fermats-little-theorem, finite-products-in-a-commutative-ring, field, subgroup, cyclic-subgroup, group-isomorphism, finite-multiplicative-subgroup-is-cyclic, binomial-coefficient, binomial-theorem, formal-derivative, absolute-value-on-a-field, non-archimedean-absolute-value, continuity-of-field-operations, hensel-lemma-simple-roots, hensel-lemma-examples, squares-in-2-adic-numbers, roots-of-unity, p-adic-exponential-logarithm-isomorphism]
proof: full
sources:
  - ref: semmes-p-adic-numbers
    loc: "p.11 (식 (73) 뒤의 문단들)–p.12 첫 문단; p.12 끝 문단–p.13 첫 문단"
    checked: original
    note: "출처는 x ∈ ℤ_p 가 1 이 아니고 법 p 로 1 과 합동이면, p 가 홀수일 때 x 의 어떤 양의 거듭제곱도 1 이 아니라는 것을 이항정리로 보이고, p = 2 이면 x² = 1 일 수 있으며 그렇지 않으면 어떤 거듭제곱도 1 이 아니라고 적는다. 출처의 ℤ_p 는 이 사이트의 p진 정수환이다. (1)은 같은 이항 전개로 거리까지 정한 것이다. 이름 '타이히뮐러 대표'와 (4)의 내용은 이 출처의 그 부분에 나오지 않는다. p.12–13 은 같은 논법을 행렬로 넓혀, p 가 홀수이면 p진 정수 성분의 가역행렬로 된 유한군이 법 p 로 줄여도 겹치지 않는다고 적는다. 크기가 1 인 행렬이면 (3)의 (iii)의 함수가 단사라는 것과 같은 내용이다."
  - ref: stein-algebraic-number-theory
    loc: "15.1절 Finite Residue Field Case (p.162); 20장 Exercises 의 둘째 묶음, 연습문제 20 (p.211)"
    checked: original
    note: "p.162 는 잉여체의 원소가 q 개인 완비체 K 에서 x^(q−1) − 1 에 헨젤 보조정리를 써서 1 의 원시 (q − 1)제곱근 ζ 를 얻고, K 의 0 이 아닌 원소를 π^n ζ^m ε(ε 은 1 과의 차의 절댓값이 1 보다 작은 원소)로 적는다. K = ℚ_p 이면 (3)의 (ii)의 존재와 (4)의 (i)의 분해에 해당한다. 연습문제 20 은 1 의 원시 5제곱근을 ℚ 에 더한 체와 ℚ_p 의 텐서곱이 체 몇 개로 나뉘는지를 p 로 나타내라고 묻는다. ℚ_p 에 1 의 5제곱근이 몇 개 있는지와 관련된 물음이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$와 $|\cdot|_p$, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_p$와 $\widehat{\mathbb{Z}}_p^{\times}$, 합동, $\operatorname{red}_1 : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_p$는 [[p-adic-integers|p진 정수환]]의 것이다. $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]의 체이고 $U(p) = \mathbb{Z}_p - \{[0]_p\}$는 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다. $\mathbb{Q}_p$의 $0$이 아닌 원소 전체의 곱셈군은 $\mathbb{Q}_p^{\times}$이다.

**1의 거듭제곱근.** $\zeta \in \mathbb{Q}_p$가 **$\mathbb{Q}_p$의 1의 거듭제곱근**(root of unity in $\mathbb{Q}_p$)인 것은 정확히 $\zeta^n = 1$인 자연수 $n$이 있을 때이다. 그 전체의 집합을 이 항목에서만 $\mathsf{W}_p$로 쓴다. 다음이 성립한다.

1. (거듭제곱과 $1$ 사이의 거리) $u \in \widehat{\mathbb{Z}}_p$라 하고, $p$가 홀수이면 $u \equiv 1 \pmod{p}$, $p = 2$이면 $u \equiv 1 \pmod{4}$라 하자. 모든 자연수 $n$에 대하여
   $$
   |u^n - 1|_p = |n|_p\,|u - 1|_p
   $$
   이다. 따라서 $u^n = 1$인 자연수 $n$이 있으면 $u = 1$이다.
2. ($p = 2$)
   - (i) $\mathsf{W}_2 = \{1, -1\}$이다.
   - (ii) 모든 $u \in \widehat{\mathbb{Z}}_2^{\times}$에 대하여 $u = \omega v$이고 $v \equiv 1 \pmod{4}$인 $\omega \in \{1, -1\}$과 $v \in \widehat{\mathbb{Z}}_2^{\times}$의 쌍 $(\omega, v)$가 정확히 하나 있다.
3. ($p$가 홀수일 때의 전체) $p$가 홀수라 하자.
   - (i) $\mathsf{W}_p = \{x \in \mathbb{Q}_p : x^{p-1} = 1\}$이고 $\mathsf{W}_p \subseteq \widehat{\mathbb{Z}}_p^{\times}$이다.
   - (ii) 모든 $c \in U(p)$에 대하여 $\operatorname{red}_1(\omega) = c$인 $\omega \in \mathsf{W}_p$가 정확히 하나 있다. 따라서 $\mathsf{W}_p$의 원소는 정확히 $p - 1$개이다.
   - (iii) $\mathsf{W}_p$는 $\mathbb{Q}_p^{\times}$의 [[subgroup|부분군]]이고 [[cyclic-subgroup|순환군]]이다. $\omega \in \mathsf{W}_p$에 $\operatorname{red}_1(\omega)$를 대응시키는 함수는 $\mathsf{W}_p$에서 $U(p)$로의 [[group-isomorphism|군 동형사상]]이다.
4. (타이히뮐러 대표) $p$가 홀수이고 $u \in \widehat{\mathbb{Z}}_p^{\times}$라 하자. (3)의 (ii)에 의해 $\operatorname{red}_1(\omega) = \operatorname{red}_1(u)$, 곧 $\omega \equiv u \pmod{p}$인 $\omega \in \mathsf{W}_p$가 정확히 하나 있다. 이 $\omega$를 $u$의 **타이히뮐러 대표**(Teichmüller representative)라 한다.
   - (i) $u = \omega' v$이고 $v \equiv 1 \pmod{p}$인 $\omega' \in \mathsf{W}_p$와 $v \in \widehat{\mathbb{Z}}_p^{\times}$의 쌍 $(\omega', v)$는 정확히 하나 있고, 그때 $\omega'$은 $u$의 타이히뮐러 대표 $\omega$이다.
   - (ii) 모든 자연수 $n$에 대하여
     $$
     |u^{p^n} - \omega|_p = p^{-n}\,|u - \omega|_p
     $$
     이다. 따라서 $u^{p^n} \equiv \omega \pmod{p^{n+1}}$이고, $n$번째 항이 $u^{p^n}$인 수열은 $\omega$로 수렴한다.
:::

:::english
Let $p$ be a prime number. The field $\mathbb{Q}_p$, the absolute value $|\cdot|_p$, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the entry on $p$-adic numbers, and $\widehat{\mathbb{Z}}_p$, $\widehat{\mathbb{Z}}_p^{\times}$, congruences, and $\operatorname{red}_1 : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_p$ are those of the entry on $p$-adic integers. $\mathbb{Z}_p$ is the field of integers modulo $p$, and $U(p) = \mathbb{Z}_p - \{[0]_p\}$ is the group of units modulo $p$. The multiplicative group of nonzero elements of $\mathbb{Q}_p$ is $\mathbb{Q}_p^{\times}$.

**Roots of unity.** An element $\zeta \in \mathbb{Q}_p$ is a **root of unity in $\mathbb{Q}_p$** if and only if there is a natural number $n$ with $\zeta^n = 1$. In this entry only, the set of all of them is written $\mathsf{W}_p$. The following hold.

1. (Distance from a power to $1$) Let $u \in \widehat{\mathbb{Z}}_p$, with $u \equiv 1 \pmod{p}$ if $p$ is odd and $u \equiv 1 \pmod{4}$ if $p = 2$. For every natural number $n$,
   $$
   |u^n - 1|_p = |n|_p\,|u - 1|_p.
   $$
   Hence, if there is a natural number $n$ with $u^n = 1$, then $u = 1$.
2. ($p = 2$)
   - (i) $\mathsf{W}_2 = \{1, -1\}$.
   - (ii) For every $u \in \widehat{\mathbb{Z}}_2^{\times}$ there is exactly one pair $(\omega, v)$ of $\omega \in \{1, -1\}$ and $v \in \widehat{\mathbb{Z}}_2^{\times}$ with $u = \omega v$ and $v \equiv 1 \pmod{4}$.
3. (All roots of unity for odd $p$) Let $p$ be odd.
   - (i) $\mathsf{W}_p = \{x \in \mathbb{Q}_p : x^{p-1} = 1\}$ and $\mathsf{W}_p \subseteq \widehat{\mathbb{Z}}_p^{\times}$.
   - (ii) For every $c \in U(p)$ there is exactly one $\omega \in \mathsf{W}_p$ with $\operatorname{red}_1(\omega) = c$. Hence $\mathsf{W}_p$ has exactly $p - 1$ elements.
   - (iii) $\mathsf{W}_p$ is a subgroup of $\mathbb{Q}_p^{\times}$ and is a cyclic group. The function sending $\omega \in \mathsf{W}_p$ to $\operatorname{red}_1(\omega)$ is a group isomorphism from $\mathsf{W}_p$ to $U(p)$.
4. (Teichmüller representative) Let $p$ be odd and $u \in \widehat{\mathbb{Z}}_p^{\times}$. By (ii) of (3) there is exactly one $\omega \in \mathsf{W}_p$ with $\operatorname{red}_1(\omega) = \operatorname{red}_1(u)$, that is, with $\omega \equiv u \pmod{p}$. This $\omega$ is called the **Teichmüller representative** of $u$.
   - (i) There is exactly one pair $(\omega', v)$ of $\omega' \in \mathsf{W}_p$ and $v \in \widehat{\mathbb{Z}}_p^{\times}$ with $u = \omega' v$ and $v \equiv 1 \pmod{p}$, and then $\omega'$ is the Teichmüller representative $\omega$ of $u$.
   - (ii) For every natural number $n$,
     $$
     |u^{p^n} - \omega|_p = p^{-n}\,|u - \omega|_p.
     $$
     Hence $u^{p^n} \equiv \omega \pmod{p^{n+1}}$, and the sequence whose $n$th term is $u^{p^n}$ converges to $\omega$.
:::

## 직관

실수체에는 $1$의 거듭제곱근이 $1$과 $-1$뿐이고, 복소수체에는 $n$마다 $1$의 $n$제곱근이 $n$개씩 있습니다([[roots-of-unity|1 의 n제곱근]]). $p$진수체에서는 $p$에 따라 다릅니다. $p$가 홀수이면 $p - 1$개가 있고 그보다 많지 않습니다. $p = 2$이면 실수체처럼 둘뿐입니다.

있다는 쪽은 헨젤 보조정리가 맡습니다. 페르마의 소정리에 의해 $p$로 나누어떨어지지 않는 나머지는 모두 법 $p$에서 $X^{p-1} - 1$의 근이고, 모두 단순근이라 하나씩 $p$진 정수로 올라갑니다.

더 없다는 쪽은 (1)이 맡습니다. $1$ 가까이에 있는 $1$이 아닌 수를 $n$제곱하면 $1$에 더 가까워질 수는 있지만, 가까워지는 정도가 $n$에 들어 있는 $p$의 개수로 정확히 정해지므로 $1$에 닿지는 못합니다. 그래서 $p$가 홀수이면 첫 자릿수가 같은 두 거듭제곱근은 나누어 보면 같은 수입니다. $1$ 가까이에 다른 거듭제곱근이 없다는 것은 [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (4)의 (ii)에서 로그로도 얻었습니다. 여기서는 급수를 쓰지 않고 거리까지 구합니다.

타이히뮐러 대표는 첫 자릿수를 나타내는 또 하나의 방법입니다. $0$이 아닌 자릿수 $1, \dots, p - 1$끼리 곱한 수는 $p$ 이상이 될 수 있어 다시 자릿수라는 보장이 없지만, 타이히뮐러 대표끼리의 곱은 다시 타이히뮐러 대표입니다. $u$를 $p$제곱할 때마다 이 대표와의 차에 $p$가 하나씩 더 붙으므로, $p$제곱을 되풀이하면 대표의 자릿수가 하나씩 드러납니다.

## 증명

:::idea
(1)은 $p \nmid n$인 경우와 $n = p$인 경우를 따로 계산하고, 나머지는 $n$에 대한 강한 귀납법으로 잇습니다. (3)은 $X^{p-1} - 1$에 단순근 올리기를 쓰고, 다른 거듭제곱근이 없다는 것을 (1)로 보입니다. (4)는 $u$를 대표와 $1$ 가까이의 수의 곱으로 나누어 (1)을 씁니다.
:::

:::hint
$u = 1 + h$라 두고 $u^p$을 이항정리로 펼치면, $p$가 홀수일 때 $ph$를 뺀 나머지 항은 모두 $ph$보다 $p$진 절댓값이 작습니다. $p = 2$이면 $u^2 - 1 = h(2 + h)$를 씁니다.
:::

:::hint
$\zeta \in \mathsf{W}_2$이면 $\zeta^2$은 가역원의 제곱이므로 법 $8$로 $1$과 합동입니다.
:::

:::proof
**(1)의 증명.** $u = 1$이면 양쪽이 $0$이다. $u \ne 1$이라 하고 $h = u - 1$이라 하자. (1)의 가정을 만족하는 $\widehat{\mathbb{Z}}_p$의 원소 전체의 집합을 이 증명에서만 $V$로 쓴다. $V$의 원소는 법 $p$로 $1$과 합동이고 그 거듭제곱도 그러하다.

*$p \nmid n$인 경우.* $u^n - 1 = (u - 1)\sum_{k=0}^{n-1} u^k$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)). $\operatorname{red}_1$은 환 준동형이고 $\operatorname{red}_1(u^k) = [1]_p$이므로 $\operatorname{red}_1$은 이 합을 $[n]_p \ne [0]_p$로 보낸다. 따라서 합의 절댓값은 $1$이고([[p-adic-integers|p진 정수환]]의 (5)의 (iv)), $|n|_p = 1$이므로 등식이 성립한다.

*$n = p$인 경우.* $p = 2$이면 $|h|_2 \le \dfrac{1}{4} < |2|_2$이므로 $|2 + h|_2 = |2|_2$이고([[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (2)의 (i)), $u^2 - 1 = (1 + h)^2 - 1 = h(2 + h)$에서 $|u^2 - 1|_2 = |2|_2\,|h|_2$이다. $p$가 홀수이면 $0 < |h|_p \le \dfrac{1}{p}$이고, [[binomial-theorem|이항정리]]의 (1)과 $C(p, 0) = 1$에 의해
$$
u^p - 1 = \sum_{k=1}^{p} C(p, k) \cdot h^k
$$
이다. $k = 1$인 항은 $ph$이고 그 절댓값은 $\dfrac{1}{p}|h|_p$이다. $2 \le k \le p - 1$이면 $p \mid C(p, k)$이므로([[binomial-coefficient|이항계수]]의 (5)) $k$번째 항의 절댓값은 $\dfrac{1}{p}|h|_p^k$ 이하이고, $|h|_p < 1$이므로 이것은 $\dfrac{1}{p}|h|_p$보다 작다. $k = p$인 항은 $h^p$이고, $p \ge 3$이므로
$$
|h^p|_p \le |h|_p^3 \le \frac{1}{p^2}|h|_p < \frac{1}{p}|h|_p
$$
이다. 한 항의 절댓값이 다른 모든 항보다 크므로 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]의 (3)의 (ii)에 의해 $|u^p - 1|_p = \dfrac{1}{p}|h|_p = |p|_p\,|u - 1|_p$이다.

어느 경우에나 $|u^p - 1|_p \le |u - 1|_p$이므로 $u^p \in V$이다.

*일반적인 $n$.* 모든 $u \in V$에서 등식이 성립한다는 명제를 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $p \nmid n$이면 이미 보았다. $n = pn'$이면 $n' < n$이고 $u^p \in V$이므로, 귀납 가정을 $u^p$과 $n'$에 써서
$$
\begin{aligned}
|u^n - 1|_p &= |(u^p)^{n'} - 1|_p \\
&= |n'|_p\,|u^p - 1|_p \\
&= |n'|_p\,|p|_p\,|u - 1|_p \\
&= |n|_p\,|u - 1|_p
\end{aligned}
$$
를 얻는다. $n$은 자연수이므로 $|n|_p \ne 0$이고, $u^n = 1$이면 $|u - 1|_p = 0$, 곧 $u = 1$이다.

**(2)의 증명.** (i) $1$과 $-1$은 제곱하면 $1$이다. $\zeta \in \mathsf{W}_2$이고 $\zeta^n = 1$이라 하자. $|\zeta|_2 = 1$이므로([[absolute-value-on-a-field|체 위의 절댓값]]의 (6)) $\zeta \in \widehat{\mathbb{Z}}_2^{\times}$이다. $\zeta^2$은 가역원이고 $\mathbb{Q}_2$의 제곱이므로 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (1)의 (i)에 의해 $\zeta^2 \equiv 1 \pmod{8}$이고, 따라서 $\zeta^2 \equiv 1 \pmod{4}$이다. $(\zeta^2)^n = 1$이므로 (1)에 의해 $\zeta^2 = 1$이다. $(\zeta - 1)(\zeta + 1) = 0$이므로 $\zeta$는 $1$이거나 $-1$이다.

(ii) 가역원 $u$는 법 $4$로 $1$과 $3$ 가운데 정확히 하나와 합동이다. $u \equiv 3 \pmod{4}$인 것은 정확히 $-u \equiv 1 \pmod{4}$일 때이므로, $u$와 $-u$ 가운데 정확히 하나가 법 $4$로 $1$과 합동이다. $\omega = 1$이면 $v = u$이고 $\omega = -1$이면 $v = -u$이므로 쌍은 정확히 하나이다.

**(3)의 증명.** $M = \{x \in \mathbb{Q}_p : x^{p-1} = 1\}$이라 하고 $f = X^{p-1} - 1 \in \widehat{\mathbb{Z}}_p[X]$라 하자. $M$은 $f$의 $\mathbb{Q}_p$ 안의 근 전체의 집합이다. 법 $p$로 줄인 다항식은 $\bar f = X^{p-1} - [1]_p$이다. $c \in U(p)$이면 [[fermats-little-theorem|페르마의 소정리]]의 (1)에 의해 $\bar f(c) = [0]_p$이다. $\bar f$의 형식적 도함수는 $(p - 1) \cdot X^{p-2}$이고 그 $c$에서의 값은 $-c^{p-2}$이므로 $[0]_p$가 아니다. 따라서 $U(p)$의 원소 $p - 1$개는 모두 $\bar f$의 단순근이다. $f$의 차수는 $p - 1$이므로, [[hensel-lemma-simple-roots|단순근 올리기]]의 (2)의 (i)과 (3)의 (ii)에 의해 각 $c \in U(p)$에 대하여 $\operatorname{red}_1(z_c) = c$인 $f$의 근 $z_c \in \widehat{\mathbb{Z}}_p$가 정확히 하나 있고 $M = \{z_c : c \in U(p)\}$이다. $M$의 원소는 $p - 1$개이다.

$M \subseteq \mathsf{W}_p$임은 정의에서 나온다. $\zeta \in \mathsf{W}_p$이고 $\zeta^n = 1$이라 하자. $|\zeta|_p = 1$이므로([[absolute-value-on-a-field|체 위의 절댓값]]의 (6)) $\zeta \in \widehat{\mathbb{Z}}_p^{\times}$이고 $c = \operatorname{red}_1(\zeta) \in U(p)$이다. $v = \zeta z_c^{-1}$이라 하면 $z_c$도 가역원이고 $\operatorname{red}_1(v) = c c^{-1} = [1]_p$이므로 $v \equiv 1 \pmod{p}$이다. 또 $v^{n(p-1)} = 1$이다. (1)에 의해 $v = 1$이고 $\zeta = z_c \in M$이다. 따라서 $\mathsf{W}_p = M$이고, (i)과 (ii)가 증명되었다.

(iii) $1 \in M$이고, $x, y \in M$이면 $(xy)^{p-1} = 1$, $(x^{-1})^{p-1} = 1$이므로 $\mathsf{W}_p = M$은 $\mathbb{Q}_p^{\times}$의 부분군이다. 유한집합이므로 [[finite-multiplicative-subgroup-is-cyclic|체의 곱셈군의 유한 부분군은 순환군이다]]의 (3)에 의해 순환군이다. $\operatorname{red}_1$은 곱을 곱으로 보내고 가역원을 $U(p)$의 원소로 보내므로 $\mathsf{W}_p$에서 $U(p)$로의 군 준동형을 주고, (ii)에 의해 그것은 전단사이다.

**(4)의 증명.** (i) $v = u\omega^{-1}$이라 하면 $\operatorname{red}_1(v) = [1]_p$이므로 $v \equiv 1 \pmod{p}$이고 $u = \omega v$이다. $u = \omega' v'$이고 $\omega' \in \mathsf{W}_p$, $v' \equiv 1 \pmod{p}$이면 $\operatorname{red}_1(\omega') = \operatorname{red}_1(u)$이므로 (3)의 (ii)에 의해 $\omega' = \omega$이고, 따라서 $v' = v$이다.

(ii) $\omega^{p-1} = 1$이므로 $\omega^p = \omega$이고, $n$에 대한 귀납법으로 $\omega^{p^n} = \omega$이다. (i)의 $v$에 대하여 $u^{p^n} = \omega^{p^n}v^{p^n} = \omega v^{p^n}$이다. $|\omega|_p = 1$이므로 (1)을 $v$와 지수 $p^n$에 쓰면
$$
\begin{aligned}
|u^{p^n} - \omega|_p &= |v^{p^n} - 1|_p \\
&= p^{-n}\,|v - 1|_p \\
&= p^{-n}\,|\omega v - \omega|_p \\
&= p^{-n}\,|u - \omega|_p
\end{aligned}
$$
이다. $|u - \omega|_p \le p^{-1}$이므로 이 값은 $p^{-(n+1)}$ 이하이다. $n$번째 항이 $p^{-(n+1)}$인 실수열은 $0$으로 수렴하므로 $n$번째 항이 $|u^{p^n} - \omega|_p$인 실수열도 $0$으로 수렴하고, [[continuity-of-field-operations|절댓값과 극한]]의 (1)에 의해 $u^{p^n}$은 $\omega$로 수렴한다.
:::

## 예시와 반례

:::example[5진수체의 네 거듭제곱근]
$p = 5$이면 $\mathsf{W}_5$의 원소는 네 개입니다. [[hensel-lemma-examples|헨젤 보조정리의 예]]의 (1)에서 $z^2 = -1$이고 $z \equiv 2 \pmod{5}$인 $z \in \widehat{\mathbb{Z}}_5$를 구했습니다. $z^4 = 1$이므로 $\mathsf{W}_5 = \{1, z, -1, -z\}$이고, $z$는 $2$의 타이히뮐러 대표입니다. (4)의 (ii)를 $u = 2$에 쓰면 대표가 한 자리씩 정해집니다.
$$
\begin{aligned}
2^5 &\equiv 7 \pmod{5^2}, \\
2^{25} &\equiv 57 \pmod{5^3}, \\
2^{125} &\equiv 182 \pmod{5^4}
\end{aligned}
$$
$7^2 + 1 = 5^2 \cdot 2$, $57^2 + 1 = 5^3 \cdot 26$, $182^2 + 1 = 5^4 \cdot 53$이므로 세 수의 제곱은 적힌 법으로 $-1$과 합동입니다.
:::

:::example[7진수체에 있는 1 의 세제곱근]
$p = 7$이면 $\mathsf{W}_7$은 원소가 여섯 개인 순환군이므로 세제곱이 $1$인 원소가 세 개 있습니다. 그 가운데 $4$의 타이히뮐러 대표 $\omega$는 $\omega \equiv 18 \pmod{7^3}$입니다. $18 \equiv 4 \pmod{7}$이고 $18^3 = 5832 = 1 + 7^3 \cdot 17$이므로, $X^3 - 1$에 [[hensel-lemma-simple-roots|단순근 올리기]]의 (2)의 (ii)를 쓰면 됩니다. $\omega^2$은 $4^2 = 16 \equiv 2$의 타이히뮐러 대표입니다. 이와 달리 $\mathbb{Q}_5$에서 세제곱이 $1$인 수는 $1$뿐입니다. $\mathsf{W}_5$의 $1$, $z$, $-1$, $-z$를 세제곱하면 $1$, $-z$, $-1$, $z$이기 때문입니다.
:::

:::counterexample[p = 2 이고 법 2 로만 1 인 −1]
$p = 2$, $u = -1$이면 $u \equiv 1 \pmod{2}$이지만 $u \not\equiv 1 \pmod{4}$입니다. $n = 2$이면 $|u^2 - 1|_2 = 0$이고 $|2|_2\,|u - 1|_2 = \dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{4}$이므로 (1)의 등식이 깨집니다. $p = 2$일 때 법 $4$를 가정한 까닭입니다.
:::

:::counterexample[서로 다른 근이 법 p 로 겹치는 경우]
$p = 2$이면 $1$과 $-1$은 $\operatorname{red}_1$의 값이 같습니다. 그래서 (3)의 (ii)와 달리 첫 자릿수가 거듭제곱근을 구별하지 못하고, (2)의 (ii)는 법 $2$ 대신 법 $4$로 대표를 정합니다. $p$가 홀수일 때 (3)의 (iii)이 말하는 단사성은 $p = 2$에서는 성립하지 않습니다.
:::

## 확인 질문

:::check[p 가 홀수일 때 1, p + 1, −1 의 타이히뮐러 대표는 무엇인가?]
차례로 $1$, $1$, $-1$입니다. $1$과 $-1$은 $\mathsf{W}_p$의 원소이므로 자기 자신이 대표입니다. $p + 1 \equiv 1 \pmod{p}$이므로 $p + 1$의 대표는 $1$입니다. (4)의 (ii)에 의해 $n$번째 항이 $(p + 1)^{p^n}$인 수열은 $1$로 수렴합니다.
:::

:::check[1 의 거듭제곱근의 개수로 ℚ₂ 와 ℚ₃ 을 구별할 수 있는가?]
구별할 수 없습니다. $\mathsf{W}_2 = \{1, -1\}$이고 $\mathsf{W}_3$의 원소도 $3 - 1 = 2$개, 곧 $1$과 $-1$입니다. 홀수인 두 소수 $p \ne \ell$이라면 $p - 1 \ne \ell - 1$이므로 개수가 다릅니다.
:::
