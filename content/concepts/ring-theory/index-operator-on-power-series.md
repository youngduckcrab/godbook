---
title: 계수에 번호를 곱하는 연산자
title_en: The Operator Multiplying Coefficients by Their Index
aliases: [번호 연산자, 멱급수의 로그 도함수, 로그 도함수의 합 공식, "q 곱하기 도함수 연산자", index operator, "operator q d/dq", logarithmic derivative of an infinite product]
kind: proposition
field: ring-theory
msc: ["13F25", "13N15", "05A15"]
level: undergrad
summary: "형식적 멱급수의 n차 계수에 n 을 곱하는 연산자 idx 를 정한다. 곱의 법칙을 만족하고 무한합과 바꿀 수 있으며, 형식적 무한곱에 쓰면 인수마다의 몫의 합이 나온다."
requires: [function, prime-number, mathematical-induction, group-homomorphism, integers-modulo-n, ring, ring-examples, ring-basic-properties, ring-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, product-over-a-finite-set-in-a-commutative-ring, field, polynomial-ring, formal-derivative, formal-power-series, invertible-formal-power-series, coefficientwise-limit, summable-family-of-power-series, formal-infinite-product, rescaling-substitution-of-power-series]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "3.1.4 Example 4: Solving a recurrence, p. 26; 3.6 Derivatives of FPSs, Definition 3.6.1, p. 90, Theorem 3.6.2, pp. 90–91; 3.7.5 The logarithmic derivative, Definition 3.7.12, pp. 106–107, Proposition 3.7.14–Corollary 3.7.16, p. 108; 3.13 Limits of FPSs, Proposition 3.13.13, p. 188; 4.1.6 Partition number vs. sums of divisors, pp. 219–223"
    checked: original
    note: "출처는 멱급수의 도함수 f′ 와 상수항이 1 인 f 의 로그 도함수 loder f = f′/f 를 쓴다. 이 항목의 연산자는 x 와 f′ 의 곱이다. (1)은 Theorem 3.6.2 의 합·상수배·곱·거듭제곱의 규칙, 계수별 극한을 지킨다는 것은 Proposition 3.13.13, (3)은 Corollary 3.7.16, (5)는 Theorem 3.6.2 (h), (4)는 유한 곱에 대한 Corollary 3.7.15 와, 출처가 221쪽에서 'By a simple limit argument'라는 말로 무한곱에 넓힌 등식에 해당한다. 이 항목은 인수의 상수항이 1 이라는 조건 대신 인수가 가역이라는 조건을 쓴다. 예시 '모든 인수가 1 − q^n 인 곱'의 계산은 출처 222쪽에 있다. 예시 '모든 계수가 1 인 급수'의 등식은 출처 26쪽의 식 (19)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이라 하자. 정수배 $n \cdot r$은 $nr$로도 쓴다. 형식적 멱급수환 $R[[{q}]]$, 계수 $\operatorname{coef}_n$, 이름 $\sum_{n \ge 0} a_n q^n$은 [[formal-power-series|형식적 멱급수환]]의 것이고(부정원을 $q$로 쓴다), 계수별 극한과 옮긴 멱급수 $f^{\varphi}$는 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것이다.

$f \in R[[{q}]]$에 대하여 $\operatorname{idx}(f) \in R[[{q}]]$를, $0$ 이상인 모든 정수 $n$에서
$$
\operatorname{coef}_n(\operatorname{idx}(f)) = n \operatorname{coef}_n(f)
$$
인 형식적 멱급수로 정한다. 곧 $f = \sum_{n \ge 0} a_n q^n$이면 $\operatorname{idx}(f) = \sum_{n \ge 0} n a_n q^n$이다. $\operatorname{idx}$는 이 사이트가 붙인 이름이다. 다음이 성립한다. $f, g \in R[[{q}]]$이다.

1. (계산 규칙) $\operatorname{idx}(f + g) = \operatorname{idx}(f) + \operatorname{idx}(g)$이고, $r \in R$에 대하여 $\operatorname{idx}(rf) = r \operatorname{idx}(f)$이다. $k \ge 0$이면 $\operatorname{idx}(r q^k) = k r q^k$이고, 특히 $\operatorname{idx}(r) = 0$이다. 또
   $$
   \operatorname{idx}(fg) = \operatorname{idx}(f)\, g + f \operatorname{idx}(g)
   $$
   이고, $j \ge 1$인 정수이면 $\operatorname{idx}(f^j) = j f^{j-1} \operatorname{idx}(f)$이다.
2. (극한과 합) $f$와 $g$의 계수가 $N$차까지 같으면 $\operatorname{idx}(f)$와 $\operatorname{idx}(g)$의 계수도 $N$차까지 같다. 따라서 $\lim_{k \to \infty} f_k = f$이면 $\lim_{k \to \infty} \operatorname{idx}(f_k) = \operatorname{idx}(f)$이고, $(f_i)_{i \in I}$가 [[summable-family-of-power-series|합산 가능한 족]]이면 $(\operatorname{idx}(f_i))_{i \in I}$도 합산 가능하고 $\operatorname{idx}\bigl(\sum_{i \in I} f_i\bigr) = \sum_{i \in I} \operatorname{idx}(f_i)$이다.
3. (역원) $f$가 $R[[{q}]]$의 [[field|가역원]]이면 $\operatorname{idx}(f^{-1}) = -\operatorname{idx}(f)\, f^{-2}$이고, 따라서 $\operatorname{idx}(f^{-1})\, f = -\operatorname{idx}(f)\, f^{-1}$이다.
4. (무한곱의 로그 도함수) $(a_i)_{i \in I}$가 [[formal-infinite-product|곱할 수 있는 족]]이고 모든 $a_i$가 가역원이라 하자. $P = \prod_{i \in I} a_i$로 두면 $(\operatorname{idx}(a_i)\, a_i^{-1})_{i \in I}$는 합산 가능하고
   $$
   \operatorname{idx}(P) = P \sum_{i \in I} \operatorname{idx}(a_i)\, a_i^{-1}
   $$
   이다.
5. (상수) $R$에서 모든 자연수 $n$과 $r \in R$에 대하여 $nr = 0$이면 $r = 0$이라 하자. 그러면 $\operatorname{idx}(f) = 0$인 것은 정확히 $f$가 상수급수일 때이다.
6. (다항식) $f$가 $R[q]$의 원소이고 $f'$이 [[formal-derivative|형식적 도함수]]이면 $\operatorname{idx}(f) = q f'$이다.
7. (대입과 계수 옮기기) $c \in R$이고 $k \ge 1$이라 하자. [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 $h = f(cq^k)$와 $e = \operatorname{idx}(f)$에 대하여 $\operatorname{idx}(h) = k\, e(cq^k)$이다. $S$가 단위원을 갖는 가환환이고 $\varphi : (R, +) \to (S, +)$가 [[group-homomorphism|군 준동형]]이면 $\operatorname{idx}(f^{\varphi}) = (\operatorname{idx}(f))^{\varphi}$이다.
:::

:::english
Let $R$ be a commutative ring with unity (in the sense of the entry on rings). An integer multiple $n \cdot r$ is also written $nr$. The ring $R[[{q}]]$, the coefficients $\operatorname{coef}_n$ and the name $\sum_{n \ge 0} a_n q^n$ are as in the entry on formal power series (with the indeterminate written $q$); coefficientwise limits and transported series $f^{\varphi}$ are as in the entry on coefficientwise limits.

For $f \in R[[{q}]]$ define $\operatorname{idx}(f) \in R[[{q}]]$ to be the formal power series with
$$
\operatorname{coef}_n(\operatorname{idx}(f)) = n \operatorname{coef}_n(f)
$$
for every integer $n \ge 0$.
That is, if $f = \sum_{n \ge 0} a_n q^n$, then $\operatorname{idx}(f) = \sum_{n \ge 0} n a_n q^n$. The name $\operatorname{idx}$ is this site's own. The following hold for $f, g \in R[[{q}]]$.

1. (Rules) $\operatorname{idx}(f + g) = \operatorname{idx}(f) + \operatorname{idx}(g)$, and $\operatorname{idx}(rf) = r \operatorname{idx}(f)$ for $r \in R$. If $k \ge 0$, then $\operatorname{idx}(r q^k) = k r q^k$, and in particular $\operatorname{idx}(r) = 0$. Moreover
   $$
   \operatorname{idx}(fg) = \operatorname{idx}(f)\, g + f \operatorname{idx}(g),
   $$
   and $\operatorname{idx}(f^j) = j f^{j-1} \operatorname{idx}(f)$ for every integer $j \ge 1$.
2. (Limits and sums) If the coefficients of $f$ and $g$ agree up to degree $N$, so do those of $\operatorname{idx}(f)$ and $\operatorname{idx}(g)$. Hence, if $\lim_{k \to \infty} f_k = f$, then $\lim_{k \to \infty} \operatorname{idx}(f_k) = \operatorname{idx}(f)$; and if $(f_i)_{i \in I}$ is a summable family, then $(\operatorname{idx}(f_i))_{i \in I}$ is summable and $\operatorname{idx}\bigl(\sum_{i \in I} f_i\bigr) = \sum_{i \in I} \operatorname{idx}(f_i)$.
3. (Inverses) If $f$ is a unit of $R[[{q}]]$, then $\operatorname{idx}(f^{-1}) = -\operatorname{idx}(f)\, f^{-2}$, and hence $\operatorname{idx}(f^{-1})\, f = -\operatorname{idx}(f)\, f^{-1}$.
4. (Logarithmic derivative of an infinite product) Let $(a_i)_{i \in I}$ be a multipliable family in which every $a_i$ is a unit, and put $P = \prod_{i \in I} a_i$. Then $(\operatorname{idx}(a_i)\, a_i^{-1})_{i \in I}$ is summable and
   $$
   \operatorname{idx}(P) = P \sum_{i \in I} \operatorname{idx}(a_i)\, a_i^{-1}.
   $$
5. (Constants) Suppose that in $R$, for all positive integers $n$ and $r \in R$, $nr = 0$ implies $r = 0$. Then $\operatorname{idx}(f) = 0$ exactly when $f$ is a constant series.
6. (Polynomials) If $f$ is an element of $R[q]$ and $f'$ is its formal derivative, then $\operatorname{idx}(f) = q f'$.
7. (Substitution and transporting coefficients) Let $c \in R$ and $k \ge 1$. With the substitution of $cq^k$ for $q$, put $h = f(cq^k)$ and $e = \operatorname{idx}(f)$; then $\operatorname{idx}(h) = k\, e(cq^k)$. If $S$ is a commutative ring with unity and $\varphi : (R, +) \to (S, +)$ is a group homomorphism, then $\operatorname{idx}(f^{\varphi}) = (\operatorname{idx}(f))^{\varphi}$.
:::

## 직관

$\operatorname{idx}$는 도함수를 구하고 $q$를 곱하는 연산과 같습니다. $q^n$을 미분하면 $nq^{n-1}$이고 $q$를 곱하면 $nq^n$이므로, 차수는 그대로 두고 계수에 번호만 곱합니다. 차수가 밀리지 않아 계수를 비교하기 편합니다.

세는 문제에서 $\operatorname{coef}_n(f)$가 크기가 $n$인 대상의 개수이면, $\operatorname{idx}(f)$의 $n$차 계수는 그 대상들의 크기를 모두 더한 값입니다. 크기의 합을 다른 방법으로도 셀 수 있으면 점화식이 하나 나옵니다.

곱에 쓰면 곱의 법칙 때문에 인수 하나씩만 건드린 것들의 합이 됩니다. 이것을 전체 곱으로 나누면 건드리지 않은 인수들이 모두 약분되고 $\operatorname{idx}(a_i) a_i^{-1}$만 남습니다. 해석학에서 $\ln$을 취해 곱을 합으로 바꾼 뒤 미분하는 계산과 같은 모양이지만, 여기서는 로그를 쓰지 않으므로 계수가 $\mathbb{Z}$나 $\mathbb{Z}_m$에 있어도 됩니다. (4)에 가정이 하나 더 있는 것에 주의합니다. 나누어야 하므로 인수가 모두 가역이어야 합니다.

## 증명

:::idea
(1)은 계수를 비교한다. 곱의 $n$차 계수에서 $n = i + j$로 나누면 곱의 법칙이 된다. (4)는 유한 곱에서 귀납법으로 보인 뒤, $N$차까지의 계수만 보면 무한곱도 유한 곱과 같다는 것을 쓴다.
:::

:::hint
(3)은 $f f^{-1} = 1$의 양쪽에 $\operatorname{idx}$를 쓴다.
:::

:::proof
**1의 증명.** 처음 세 등식은 계수에서 바로 나온다. 곱의 $n$차 계수를 보면
$$
\begin{aligned}
n \operatorname{coef}_n(fg) &= \sum_{i=0}^{n} n a_i b_{n-i} \\
&= \sum_{i=0}^{n} (i a_i) b_{n-i} \\
&\quad + \sum_{i=0}^{n} a_i \bigl( (n - i) b_{n-i} \bigr)
\end{aligned}
$$
이고($f = \sum a_n q^n$, $g = \sum b_n q^n$으로 썼다), 오른쪽은 $\operatorname{idx}(f) g + f \operatorname{idx}(g)$의 $n$차 계수이다. 거듭제곱은 $j$에 대한 귀납법으로 보인다([[mathematical-induction|수학적 귀납법]]). $j = 1$이면 $f^0 = 1$이므로 성립하고, $\operatorname{idx}(f^{j+1}) = \operatorname{idx}(f^j) f + f^j \operatorname{idx}(f) = (j + 1) f^j \operatorname{idx}(f)$이다.

**2의 증명.** 첫 문장은 정의에서 나온다. 극한은 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (2)에서 나온다. 합에서는 $\operatorname{coef}_n(\operatorname{idx}(f_i)) \ne 0$이면 $\operatorname{coef}_n(f_i) \ne 0$이므로 합산 가능하고, $I_n = \{i \in I : \operatorname{coef}_n(f_i) \ne 0\}$ 위에서 $n \sum_{i \in I_n} \operatorname{coef}_n(f_i) = \sum_{i \in I_n} n \operatorname{coef}_n(f_i)$이므로 등식이 성립한다([[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (1)).

**3의 증명.** $f f^{-1} = 1$에 (1)을 쓰면 $\operatorname{idx}(f) f^{-1} + f \operatorname{idx}(f^{-1}) = 0$이다. $f^{-1}$을 곱하면 첫째 등식을, 그대로 옮기면 둘째 등식을 얻는다.

**4의 증명.** 먼저 $E$가 유한집합일 때 $P_E = \prod_{i \in E} a_i$에 대하여 $\operatorname{idx}(P_E) = P_E \sum_{i \in E} \operatorname{idx}(a_i) a_i^{-1}$임을 $|E|$에 대한 귀납법으로 보인다. $E = \emptyset$이면 $P_E = 1$이고 양쪽이 $0$이다. $s \in E$이고 $E' = E - \{s\}$에서 성립하면 $P_E = P_{E'} a_s$이므로
$$
\begin{aligned}
\operatorname{idx}(P_E) &= \operatorname{idx}(P_{E'})\, a_s + P_{E'} \operatorname{idx}(a_s) \\
&= P_E \sum_{i \in E'} \operatorname{idx}(a_i) a_i^{-1} \\
&\quad + P_E \operatorname{idx}(a_s) a_s^{-1}
\end{aligned}
$$
이고 이것이 $E$에서의 등식이다.

이제 일반적인 경우이다. $\operatorname{idx}(1) = 0$이므로 $\operatorname{idx}(a_i) = \operatorname{idx}(a_i - 1)$이다. $(a_i - 1)_{i \in I}$가 합산 가능하므로 (2)에 의해 $(\operatorname{idx}(a_i))_{i \in I}$도 합산 가능하고, [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (ii)에 의해 $(\operatorname{idx}(a_i) a_i^{-1})_{i \in I}$도 합산 가능하다. $N \ge 0$이라 하고 $N$차까지 통하는 $E$를 잡자. $i \notin E$이면 $a_i - 1$과 $0$의 계수가 $N$차까지 같으므로 $\operatorname{idx}(a_i)$와 $\operatorname{idx}(a_i) a_i^{-1}$의 계수도 $N$차까지 $0$이다. 따라서 $\sum_{i \in I} \operatorname{idx}(a_i) a_i^{-1}$과 $\sum_{i \in E} \operatorname{idx}(a_i) a_i^{-1}$의 계수가 $N$차까지 같다(같은 항목의 (2)의 (i)). $P$와 $P_E$의 계수도 $N$차까지 같으므로 (2)에 의해 $\operatorname{idx}(P)$와 $\operatorname{idx}(P_E)$도 그렇고, [[formal-power-series|형식적 멱급수환]]의 (5)의 (iii)에 의해 (4)의 오른쪽도 $E$에 대한 오른쪽과 계수가 $N$차까지 같다. 유한집합에서의 등식에 의해 양쪽의 계수가 $N$차까지 같다. $N$은 임의이다.

**5의 증명.** $\operatorname{idx}(f) = 0$이면 $n \ge 1$에서 $n a_n = 0$이므로 $a_n = 0$이다. 거꾸로 상수급수에서는 (1)에 의해 $0$이다.

**6의 증명.** $q f'$의 $0$차 계수는 $0$이고, $n \ge 1$이면 $n$차 계수는 $\operatorname{coef}_{n-1}(f') = n \operatorname{coef}_n(f)$이다.

**7의 증명.** $h$의 $kn$차 계수는 $c^n a_n$이므로 $\operatorname{idx}(h)$의 $kn$차 계수는 $kn c^n a_n = k \cdot c^n (n a_n)$이고, $k$의 배수가 아닌 차수의 계수는 양쪽 모두 $0$이다. 둘째 문장은 $\varphi(n \cdot r) = n \cdot \varphi(r)$이라는 것이다.
:::

## 예시와 반례

:::example[모든 계수가 1 인 급수]
$f = (1 - q)^{-1} = \sum_{n \ge 0} q^n$이라 합시다. $\operatorname{idx}(1 - q) = -q$이므로 (3)에 의해 $\operatorname{idx}(f) = q (1 - q)^{-2}$입니다. 계수로 보면 $\sum_{n \ge 0} n q^n = q (1 - q)^{-2}$입니다.
:::

:::example[모든 인수가 1 − q^n 인 곱]
$P = \prod_{n \ge 1} (1 - q^n)$이라 합시다. $\operatorname{idx}(1 - q^n) = -n q^n$이므로 (4)에 의해 $\operatorname{idx}(P) = -P \sum_{n \ge 1} n q^n (1 - q^n)^{-1}$입니다. $n q^n (1 - q^n)^{-1} = \sum_{j \ge 1} n q^{nj}$이므로 오른쪽 합의 $m$차 계수는 $nj = m$인 쌍 $(n, j)$에 걸친 $n$의 합, 곧 $m$의 양의 약수의 합입니다. 처음 몇 항은 $q + 3q^2 + 4q^3 + 7q^4 + 6q^5 + \cdots$입니다.
:::

:::counterexample[상수가 아닌데 $\operatorname{idx}$가 $0$인 급수]
$p$가 소수이고 $R = \mathbb{Z}_p$라 합시다. $\operatorname{idx}(q^p) = p q^p = 0$이지만 $q^p$는 상수급수가 아닙니다. $\mathbb{Z}_p$에서는 $r \ne 0$이어도 $pr = 0$이므로 (5)의 가정이 성립하지 않습니다.
:::

:::counterexample[인수가 가역이 아닌 곱]
$R = \mathbb{Z}$이고 $I$가 원소 하나인 집합, $a = q$라 합시다. $\operatorname{idx}(q) = q$이지만 $q^{-1}$이 $\mathbb{Z}[[{q}]]$에 없으므로 (4)의 오른쪽을 쓸 수 없습니다. 이때에는 (1)의 곱의 법칙을 바로 써야 합니다.
:::

## 확인 질문

:::check[$\operatorname{idx}(f) = f$인 $f$는 어떤 것인가? $R = \mathbb{Z}$에서 답하라.]
$f = rq$($r \in \mathbb{Z}$)인 것들입니다. 모든 $n$에서 $(n - 1) a_n = 0$이어야 하므로 $n \ne 1$이면 $a_n = 0$입니다.
:::

:::check[$f$의 상수항이 $1$일 때, $\operatorname{idx}(f) f^{-1}$을 알면 $f$를 알 수 있는가? $R = \mathbb{Z}$에서 답하라.]
그렇습니다. 상수항이 $1$인 $f$와 $g$에서 $\operatorname{idx}(f) f^{-1} = \operatorname{idx}(g) g^{-1}$이면 (1)과 (3)에 의해 $\operatorname{idx}(f g^{-1}) = f g^{-1} \bigl( \operatorname{idx}(f) f^{-1} - \operatorname{idx}(g) g^{-1} \bigr) = 0$입니다. (5)에 의해 $f g^{-1}$은 상수이고 상수항이 $1$이므로 $f = g$입니다.
:::
