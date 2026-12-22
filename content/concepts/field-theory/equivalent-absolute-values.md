---
title: 동치인 절댓값
title_en: Equivalent Absolute Values
aliases: [절댓값의 동치, 같은 위상을 주는 절댓값, equivalence of absolute values]
kind: theorem
field: field-theory
msc: ["12J25", "12J15"]
level: undergrad
summary: "한 체 위의 두 절댓값이 같은 거리위상을 주는 것, 값이 1 보다 작은 원소들이 서로 같은 것, 한쪽이 다른 쪽의 양의 실수 제곱인 것은 모두 같은 말이고, 이때 두 절댓값이 동치라 한다. 비아르키메데스인지와 자명한지는 동치인 절댓값끼리 같다. 자명하지 않은 절댓값에서 지수는 하나로 정해진다."
requires: [absolute-value-on-a-field, powers-of-an-absolute-value, non-archimedean-absolute-value, continuity-of-field-operations, field, real-power, natural-logarithm, rationals-are-dense, rational-numbers-field, topology-examples, sequence-in-a-space, cauchy-sequence-in-metric-space, equivalence-relation, order-properties-of-reals, p-adic-absolute-value, finite-products-in-a-commutative-ring, absolute-value]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.1 Valuations, Definition 13.1.2, p.135–136; 14.1 Topology, Lemma 14.1.1, p.145; Lemma 14.1.3 과 Proposition 14.1.4 와 증명, p.145–146; 14.3 Weak Approximation, Remark 14.3.2, p.154"
    checked: original
    note: "출처는 (c)를 동치의 정의로 삼고, Lemma 14.1.1 에서 (c)이면 (a)임을, Lemma 14.1.3 과 Proposition 14.1.4 에서 (a)이면 (c)임을 보인다. 그 증명은 (b)를 거친다. (b)에서 (c)로 갈 때 출처는 두 원소 w, z 의 정수 거듭제곱의 곱을 쓰고 로그의 비를 유리수와 견준다. 이 항목은 z 의 자리에 값이 1 보다 큰 원소 a 를 하나 고정하고 같은 비교를 한다. Remark 14.3.2 는 자명하지 않은 두 valuation 에서 |a|₁ < 1 이면 |a|₂ < 1 이라는 한 방향만으로 역이 따라 나옴을 보인다. (1)의 뒤 문장이 이에 해당한다."
  - ref: stein-algebraic-number-theory
    loc: "13.2 Types of Valuations, 첫 문단, p.137; Definition 13.2.4 뒤의 문단, p.138; Lemma 13.2.7 과 증명, p.139"
    checked: original
    note: "출처는 비아르키메데스라는 성질이 동치인 valuation 끼리 같다고 적는다. (4)가 이에 해당한다. Lemma 13.2.7 은 비아르키메데스인 두 valuation 이 동치인 것이 정수환이 같은 것과 같다는 진술이고, '값이 1 이하인 원소들이 같으면 동치일까요?'로 시작하는 확인 질문은 비아르키메데스라는 가정 없이 같은 것을 묻는다."
  - ref: mathlib4-p-adic-numbers
    loc: "Analysis/AbsoluteValue/Equivalence.lean:33 (IsEquiv), :97 (isEquiv_trivial_iff_eq_trivial), :104 (isEquiv_iff_lt_one_iff), :115 (isEquiv_of_lt_one_imp), :309 (log_div_log_eq_log_div_log), :339 (isEquiv_iff_exists_rpow_eq), :385 (isEquiv_iff_isHomeomorph); NumberTheory/Ostrowski.lean:452 (not_real_isEquiv_padic)"
    checked: original
    note: "동치를 두 원소의 크기 비교가 같다는 것으로 정의한다. :104 는 (b), :339 는 (c), :385 는 (a)와의 동치이고, :115 는 (1)의 뒤 문장, :97 은 (3)의 첫 문장이다. :309 는 로그의 비가 원소에 따라 달라지지 않는다는 것으로 (3)의 식에 해당한다. Ostrowski.lean:452 는 예시 'p진 절댓값과 보통 절댓값은 동치가 아니다'와 같은 사실이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$K$는 [[field|체]]이고 $|\cdot|_{\mathrm{a}}$, $|\cdot|_{\mathrm{b}}$는 $K$ 위의 [[absolute-value-on-a-field|절댓값]]이다. 절댓값이 정하는 거리와 그 거리위상은 [[absolute-value-on-a-field|체 위의 절댓값]]의 (7)의 것이고, 양의 실수 $c$에 대한 $|\cdot|_{\mathrm{a}}^{\,c}$은 [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 것이다.

1. (세 조건) 다음 세 조건은 서로 같은 말이다.
   - (a) $|\cdot|_{\mathrm{a}}$와 $|\cdot|_{\mathrm{b}}$가 정하는 거리의 거리위상이 같다.
   - (b) 모든 $x \in K$에 대하여, $|x|_{\mathrm{a}} < 1$인 것은 정확히 $|x|_{\mathrm{b}} < 1$일 때이다.
   - (c) $|\cdot|_{\mathrm{b}} = |\cdot|_{\mathrm{a}}^{\,c}$인 양의 실수 $c$가 있다.

   $|\cdot|_{\mathrm{a}}$가 자명하지 않을 때는 (b)를 "$|x|_{\mathrm{a}} < 1$인 모든 $x \in K$에서 $|x|_{\mathrm{b}} < 1$이다"로 바꾸어도 된다.

이 세 조건이 성립할 때 $|\cdot|_{\mathrm{a}}$와 $|\cdot|_{\mathrm{b}}$를 **동치인 절댓값**(equivalent absolute values)이라 하고, "$|\cdot|_{\mathrm{a}}$는 $|\cdot|_{\mathrm{b}}$와 동치이다"라고 한다. 다음이 성립한다.

2. (동치관계) 이 관계는 $K$ 위의 절댓값 전체의 집합 위의 [[equivalence-relation|동치관계]]이다.
3. (지수의 유일성) 자명한 절댓값과 동치인 절댓값은 자명한 절댓값뿐이다. $|\cdot|_{\mathrm{a}}$와 $|\cdot|_{\mathrm{b}}$가 동치이고 $|\cdot|_{\mathrm{a}}$가 자명하지 않으면 (c)의 $c$는 하나뿐이고, $|x|_{\mathrm{a}}$가 $0$도 $1$도 아닌 모든 $x \in K$에서
   $$
   c = \frac{\ln |x|_{\mathrm{b}}}{\ln |x|_{\mathrm{a}}}
   $$
   이다.
4. (동치인 절댓값이 함께 갖는 것) $|\cdot|_{\mathrm{a}}$와 $|\cdot|_{\mathrm{b}}$가 동치이면, 하나가 [[non-archimedean-absolute-value|비아르키메데스 절댓값]]인 것은 정확히 다른 하나가 그럴 때이다. 또 $K$의 수열이 $|\cdot|_{\mathrm{a}}$로 $x \in K$에 수렴하는 것은 정확히 $|\cdot|_{\mathrm{b}}$로 $x$에 수렴할 때이고, $|\cdot|_{\mathrm{a}}$로 코시 수열인 것은 정확히 $|\cdot|_{\mathrm{b}}$로 코시 수열일 때이다.
:::

:::english
Let $K$ be a field and let $|\cdot|_{\mathrm{a}}$, $|\cdot|_{\mathrm{b}}$ be absolute values on $K$. The metric defined by an absolute value, its metric topology, and the power $|\cdot|_{\mathrm{a}}^{\,c}$ for a positive real number $c$ are as defined earlier.

1. (Three conditions) The following three conditions are equivalent.
   - (a) The metrics defined by $|\cdot|_{\mathrm{a}}$ and $|\cdot|_{\mathrm{b}}$ have the same metric topology.
   - (b) For every $x \in K$, $|x|_{\mathrm{a}} < 1$ if and only if $|x|_{\mathrm{b}} < 1$.
   - (c) There is a positive real number $c$ with $|\cdot|_{\mathrm{b}} = |\cdot|_{\mathrm{a}}^{\,c}$.

   If $|\cdot|_{\mathrm{a}}$ is nontrivial, (b) may be replaced by "$|x|_{\mathrm{b}} < 1$ for every $x \in K$ with $|x|_{\mathrm{a}} < 1$".

When these conditions hold, $|\cdot|_{\mathrm{a}}$ and $|\cdot|_{\mathrm{b}}$ are called **equivalent absolute values**. The following hold.

2. (Equivalence relation) This is an equivalence relation on the set of all absolute values on $K$.
3. (Uniqueness of the exponent) The only absolute value equivalent to the trivial one is the trivial one. If $|\cdot|_{\mathrm{a}}$ and $|\cdot|_{\mathrm{b}}$ are equivalent and $|\cdot|_{\mathrm{a}}$ is nontrivial, the number $c$ in (c) is unique, and $c = \ln |x|_{\mathrm{b}} / \ln |x|_{\mathrm{a}}$ for every $x \in K$ such that $|x|_{\mathrm{a}}$ is neither $0$ nor $1$.
4. (What equivalent absolute values share) If $|\cdot|_{\mathrm{a}}$ and $|\cdot|_{\mathrm{b}}$ are equivalent, then one is non-archimedean if and only if the other is. Moreover, a sequence in $K$ converges to $x \in K$ with respect to $|\cdot|_{\mathrm{a}}$ if and only if it does so with respect to $|\cdot|_{\mathrm{b}}$, and it is a Cauchy sequence with respect to $|\cdot|_{\mathrm{a}}$ if and only if it is one with respect to $|\cdot|_{\mathrm{b}}$.
:::

## 직관

절댓값을 쓰는 까닭이 극한을 말하기 위해서라면, 같은 수열을 같은 극한으로 보내는 두 절댓값은 굳이 구별할 필요가 없습니다. 이 정리는 그런 두 절댓값이 얼마나 다를 수 있는지 묻고, 눈금을 거듭제곱으로 다시 매긴 정도의 차이뿐이라고 답합니다.

놀라운 것은 (b)에서 (c)가 나온다는 것입니다. (b)는 원소마다 "값이 $1$보다 작은가"라는 예, 아니요의 답만 맞추어 보는 조건입니다. 그런데 곱셈이 있으면 이 답들에서 값 자체를 읽어낼 수 있습니다. 값이 $1$보다 큰 원소 $a$를 자의 눈금으로 삼고, $x^n$과 $a^m$ 가운데 어느 쪽이 큰지를 모든 정수 $m$과 자연수 $n$에 대해 물으면 $|x|$가 $|a|$의 몇 제곱인지 유리수로 얼마든지 가깝게 조일 수 있습니다. 이 물음은 $x^n a^{-m}$의 값이 $1$보다 작은지를 묻는 것이므로 두 절댓값의 답이 같고, 그래서 지수도 같습니다.

## 증명

:::idea
(a)에서 (b)는 "$x^n$이 $0$으로 가는 것은 값이 $1$보다 작을 때"라는 사실에서, (c)에서 (a)는 거듭제곱해도 공이 바뀌지 않는다는 것에서 나옵니다. (b)에서 (c)로 갈 때는 값이 $1$보다 큰 원소 $a$를 하나 고정하고 다른 원소의 값을 $|a|$의 거듭제곱으로 적습니다.
:::

:::hint
$|x|_{\mathrm{a}} = |a|_{\mathrm{a}}^{\,t}$이고 $|x|_{\mathrm{b}} = |a|_{\mathrm{b}}^{\,u}$일 때 $t < u$라면 그 사이에 유리수 $m/n$이 있습니다. $x^n a^{-m}$의 두 값을 견주어 봅시다.
:::

:::proof
**(1).** **(a)이면 (b)이다.** $x \in K$라 하자. [[continuity-of-field-operations|절댓값과 극한]]의 (5)에 의해, $|x|_{\mathrm{a}} < 1$인 것은 정확히 $n$번째 항이 $x^n$인 수열이 $|\cdot|_{\mathrm{a}}$의 거리위상에서 $0$으로 수렴할 때이다. $|\cdot|_{\mathrm{b}}$에서도 같다. 수열의 수렴은 위상만으로 정해지므로([[sequence-in-a-space|위상공간의 수열과 수렴]]) 두 위상이 같으면 (b)가 성립한다.

**(c)이면 (a)이다.** [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 (5)의 (i)이다.

**(b)이면 (c)이다.** 먼저 $|\cdot|_{\mathrm{a}}$가 자명하다고 하자. $|x|_{\mathrm{a}} < 1$인 $x$는 $0$뿐이므로 (b)에 의해 $|x|_{\mathrm{b}} < 1$인 $x$도 $0$뿐이다. [[absolute-value-on-a-field|체 위의 절댓값]]의 (3)의 (ii)에 의해 $|\cdot|_{\mathrm{b}}$도 자명하고, $c = 1$로 두면 된다.

$|\cdot|_{\mathrm{a}}$가 자명하지 않다고 하자. 이제부터는 다음만 가정한다.
$$
|x|_{\mathrm{a}} < 1 \text{이면 } |x|_{\mathrm{b}} < 1 \text{이다.}
$$
같은 항목의 (3)의 (ii)에 의해 $|a|_{\mathrm{a}} > 1$인 $a \in K$가 있다. 그런 $a$를 하나 고정하고 $\alpha = |a|_{\mathrm{a}}$, $\beta = |a|_{\mathrm{b}}$로 두자. $|a^{-1}|_{\mathrm{a}} = \alpha^{-1} < 1$이므로 $\beta^{-1} = |a^{-1}|_{\mathrm{b}} < 1$이고 $\beta > 1$이다. 따라서 $\ln \alpha > 0$이고 $\ln \beta > 0$이다.

$x \in K$이고 $x \ne 0$이라 하자. $t = \ln |x|_{\mathrm{a}}/\ln \alpha$, $u = \ln |x|_{\mathrm{b}}/\ln \beta$로 두면 [[real-power|양수의 실수 거듭제곱]]의 정의에 의해
$$
|x|_{\mathrm{a}} = \alpha^t, \qquad |x|_{\mathrm{b}} = \beta^u
$$
이다. $t = u$임을 보인다. $m$이 정수이고 $n$이 자연수이면
$$
\begin{aligned}
|x^n a^{-m}|_{\mathrm{a}} &= \alpha^{nt - m}, \\
|x^n a^{-m}|_{\mathrm{b}} &= \beta^{nu - m}
\end{aligned}
$$
이다([[absolute-value-on-a-field|체 위의 절댓값]]의 (1)의 (iii)). $\alpha > 1$이므로 첫째 값이 $1$보다 작은 것은 정확히 $t < m/n$일 때이고, $\beta > 1$이므로 둘째 값이 $1$보다 작은 것은 정확히 $u < m/n$일 때이다.

$t < u$라면 $t < q < u$인 유리수 $q$가 있다([[rationals-are-dense|유리수의 조밀성]]의 (2)). [[rational-numbers-field|유리수체]]의 (2)의 (ii)에 의해 $q = m/n$인 정수 $m$과 자연수 $n$이 있다. $t < m/n$이므로 $|x^n a^{-m}|_{\mathrm{a}} < 1$이고, 가정에 의해 $|x^n a^{-m}|_{\mathrm{b}} < 1$, 곧 $u < m/n = q$이다. 모순이다. $u < t$라면 $x^{-1}$에 대한 두 수는 $-t$와 $-u$이고 $-t < -u$이므로, 같은 논법을 $x^{-1}$에 쓰면 모순이다. 따라서 $t = u$이다.

$c = \ln \beta/\ln \alpha$로 두면 $c > 0$이고 $\alpha^c = \beta$이며, $c$는 $x$에 따르지 않는다. 모든 $x \ne 0$에서 $|x|_{\mathrm{b}} = \beta^t = \alpha^{ct} = |x|_{\mathrm{a}}^{\,c}$이고 $x = 0$에서는 양변이 $0$이다. 곧 (c)가 성립한다.

(b)는 위에서 가정한 조건을 포함하므로 세 조건이 같은 말이라는 증명이 끝났고, $|\cdot|_{\mathrm{a}}$가 자명하지 않을 때 그 조건만으로 (c)가 나온다는 것도 보였다.

**(2).** (a)는 두 거리위상이 같다는 조건이므로 반사적이고 대칭적이고 추이적이다.

**(3).** $|\cdot|_{\mathrm{b}} = |\cdot|_{\mathrm{a}}^{\,c}$이고 $|\cdot|_{\mathrm{a}}$가 자명하면 [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 (5)의 (iii)에 의해 $|\cdot|_{\mathrm{b}}$도 자명하다. $|x|_{\mathrm{a}}$가 $0$도 $1$도 아니면 $\ln |x|_{\mathrm{a}} \ne 0$이고, $|x|_{\mathrm{b}} = |x|_{\mathrm{a}}^{\,c}$의 양변에 로그를 취하면 $\ln |x|_{\mathrm{b}} = c \ln |x|_{\mathrm{a}}$이다. $|\cdot|_{\mathrm{a}}$가 자명하지 않으면 그런 $x$가 있으므로 $c$는 하나뿐이다.

**(4).** (c)와 [[powers-of-an-absolute-value|절댓값의 거듭제곱]]의 (5)의 (ii), (iii)에서 나온다.
:::

## 예시와 반례

:::example[보통 절댓값과 그 제곱근]
$\mathbb{Q}$에서 $|\cdot|_{\infty}$와 $|\cdot|_{\infty}^{\,1/2}$은 동치인 절댓값입니다. $|x|_{\infty} = 4$이면 $|x|_{\infty}^{\,1/2} = 2$이므로 두 거리는 다르지만, 뒤의 거리로 $0$에서 $1/2$보다 가까운 점들은 앞의 거리로 $0$에서 $1/4$보다 가까운 점들과 같습니다.
:::

:::example[p진 절댓값과 보통 절댓값은 동치가 아니다]
$p$가 소수이면 $|p|_p = 1/p < 1$이지만 $|p|_{\infty} = p > 1$입니다. (b)가 깨지므로 $|\cdot|_p$와 $|\cdot|_{\infty}$는 동치가 아닙니다. 원소 하나로 두 위상이 다르다는 것까지 알 수 있습니다. 하나는 비아르키메데스이고 다른 하나는 아르키메데스라는 것을 (4)에 넣어도 같은 결론이 나옵니다.
:::

:::counterexample[자명한 절댓값에서 한쪽 방향만 확인하면]
(1)의 마지막 문장에서 $|\cdot|_{\mathrm{a}}$가 자명하지 않다는 가정은 뺄 수 없습니다. $\mathbb{Q}$에서 $|\cdot|_{\mathrm{a}}$가 자명한 절댓값이고 $|\cdot|_{\mathrm{b}} = |\cdot|_{\infty}$라 합시다. $|x|_{\mathrm{a}} < 1$이면 $x = 0$이므로 $|x|_{\mathrm{b}} < 1$입니다. 그러나 $|1/2|_{\mathrm{b}} < 1$이고 $|1/2|_{\mathrm{a}} = 1$이라서 두 절댓값은 동치가 아닙니다.
:::

## 확인 질문

:::check[$|\cdot|_{\mathrm{b}}$가 $\mathbb{Q}$의 $2$진 절댓값과 동치이고 $|2|_{\mathrm{b}} = 1/8$입니다. $|12|_{\mathrm{b}}$는 얼마일까요?]
$1/64$입니다. $|2|_2 = 1/2$이므로 $(1/2)^c = 1/8$에서 $c = 3$입니다. $12 = 2^2 \cdot 3$이므로 $|12|_2 = 1/4$이고 $|12|_{\mathrm{b}} = (1/4)^3 = 1/64$입니다.
:::

:::check[값이 1 이하인 원소들이 같으면 동치일까요? 곧 모든 $x \in K$에서 "$|x|_{\mathrm{a}} \le 1$인 것은 정확히 $|x|_{\mathrm{b}} \le 1$일 때"이면 두 절댓값은 동치일까요?]
동치입니다. $x \ne 0$일 때 $|x|_{\mathrm{a}} < 1$인 것은 $|x^{-1}|_{\mathrm{a}} > 1$인 것, 곧 $|x^{-1}|_{\mathrm{a}} \le 1$이 아닌 것과 같습니다. 가정에 의해 이것은 $|x^{-1}|_{\mathrm{b}} \le 1$이 아닌 것, 곧 $|x|_{\mathrm{b}} < 1$인 것과 같습니다. $x = 0$에서는 두 값이 모두 $0$이므로 (b)가 성립합니다.
:::
