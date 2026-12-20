---
title: 대수적 정수인 1 의 거듭제곱근의 평균
title_en: Averages of Roots of Unity That Are Algebraic Integers
aliases: [1 의 거듭제곱근의 평균이 대수적 정수이면, 모두 같거나 합이 0, average of roots of unity that is an algebraic integer, Burnside's lemma on roots of unity]
kind: theorem
field: number-theory
msc: ["11R18", "20C15"]
level: undergrad
summary: 1 의 거듭제곱근 n 개의 평균이 대수적 정수인 것은 정확히 그 합이 0 이거나 n 개가 모두 같을 때이다. 모두 같지 않으면 평균의 절댓값과 그 모든 자기동형의 상의 절댓값이 1 이하이고 평균 자신은 1 보다 작아서, 상들의 곱인 정수의 절댓값이 1 보다 작아 0 이 된다.
requires: [mathematical-induction, set, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, prime-number, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, ring, ring-homomorphism, field, subfield, finite-sums-in-a-ring, product-over-a-finite-set-in-a-commutative-ring, rational-numbers-field, automorphism-group-of-extension, complex-number, complex-field, modulus-of-complex-number, roots-of-unity, splitting-fields-in-complex-numbers, cyclotomic-field, algebraic-integer, average-of-roots-of-unity, galois-conjugates-of-algebraic-integers]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside’s Theorem, Lemma 4.22 와 그 증명, p.53"
    checked: original
    note: "Lemma 4.22 는 1 의 거듭제곱근 ε_1, …, ε_n 의 평균 (ε_1 + ⋯ + ε_n)/n 이 대수적 정수이면 ε_1 = ⋯ = ε_n 이거나 ε_1 + ⋯ + ε_n = 0 이라고 진술한다. (1)의 ⇒ 방향과 같은 진술이다. 출처의 증명은 모두 같지 않으면 |a| < 1, 켤레의 절댓값은 1 이하, 켤레 전체의 곱은 정수라서 0, 따라서 a = 0 의 네 단계이고 이 항목의 증명의 길과 같다. 이 항목은 출처의 '켤레 전체' 대신 원분체의 자기동형 전체를 쓰고, 둘째와 셋째 단계를 1 의 거듭제곱근의 평균 항목과 원분체의 자기동형과 대수적 정수 항목으로 인용한다. 출처는 ε_i 가 모두 같은 1 의 m제곱근이라는 m 을 따로 두지 않는다. 이 항목은 유한 개의 1 의 거듭제곱근이 모두 하나의 μ_m 에 든다는 것을 가정으로 둔다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, Lemma 16.2 의 증명, p.73–74"
    checked: original
    note: "출처는 이 사실을 따로 진술하지 않고 지표의 값 α = χ_i(g_j)/n_i 에 대해 같은 논법을 바로 쓴다: |α| < 1 이면, α 가 대수적 정수이고 σ(α) 도 같은 꼴이라 |σ(α)| ≤ 1 이므로 |N(α)| < 1 이고, N(α) 가 정수라서 0 이며 따라서 α = 0 이다. ω_k = ζ^{a_k} 로 쓰는 것은 ε_k ∈ μ_m 이 원분체 안에 있다는 이 항목의 (1)의 첫 단계에 해당한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mu_m$은 [[roots-of-unity|1 의 n제곱근]]의 것이고, 대수적 정수는 [[algebraic-integer|대수적 정수]]의 것이며, 체 $\mathbb{C}$와 함수 $\iota : \mathbb{R} \to \mathbb{C}$는 [[complex-field|복소수체]]의 것이다. 합 $\sum_{k=1}^{n}$은 체 $\mathbb{C}$를 환으로 보고 쓴 [[finite-sums-in-a-ring|환의 유한 합]]이고, "$\varepsilon_1 = \cdots = \varepsilon_n$"은 [[average-of-roots-of-unity|1 의 거듭제곱근의 평균]]의 뜻이다.

아래에서 $n$과 $m$은 자연수이고, $\varepsilon_1, \dots, \varepsilon_n$은 모두 $\mu_m$의 원소인 복소수의 열이며,
$$
s = \sum_{k=1}^{n} \varepsilon_k, \qquad \alpha = \iota(n)^{-1} s
$$
이다.

1. (판정) $\alpha$가 대수적 정수인 것은 정확히 $s = 0$이거나 $\varepsilon_1 = \cdots = \varepsilon_n$일 때이다.
2. (두 경우의 값) $s = 0$인 것은 정확히 $\alpha = 0$일 때이다. $\varepsilon_1 = \cdots = \varepsilon_n$이면 $\alpha = \varepsilon_1$이다.
3. (대수적 정수가 아닌 경우) $s \ne 0$이고 $\varepsilon_1 = \cdots = \varepsilon_n$이 아니면 $\alpha$는 대수적 정수가 아니다.
:::

:::english
Let $n$ and $m$ be positive integers, $\varepsilon_1, \dots, \varepsilon_n \in \mu_m$, $s = \varepsilon_1 + \dots + \varepsilon_n$ and $\alpha = s/n$.

1. (Criterion) $\alpha$ is an algebraic integer if and only if $s = 0$ or $\varepsilon_1 = \dots = \varepsilon_n$.
2. (Values in the two cases) $s = 0$ if and only if $\alpha = 0$; if $\varepsilon_1 = \dots = \varepsilon_n$, then $\alpha = \varepsilon_1$.
3. (Not an algebraic integer) If $s \ne 0$ and the $\varepsilon_k$ are not all equal, then $\alpha$ is not an algebraic integer.
:::

## 직관

$\alpha$가 대수적 정수이고 $\varepsilon_k$가 모두 같지는 않다고 해 봅시다. [[average-of-roots-of-unity|1 의 거듭제곱근의 평균]]에 의해 $|\alpha| < 1$입니다. 원분체의 자기동형 $\sigma$는 1 의 거듭제곱근을 1 의 거듭제곱근으로 보내므로 $\sigma(\alpha)$도 1 의 거듭제곱근 $n$개의 평균이고, 그래서 $|\sigma(\alpha)| \le 1$입니다.

이제 모든 $\sigma(\alpha)$를 곱하면, 절댓값이 $1$ 이하인 수들과 절댓값이 $1$보다 작은 $\alpha$ 하나의 곱이므로 절댓값이 $1$보다 작습니다. 그런데 [[galois-conjugates-of-algebraic-integers|원분체의 자기동형과 대수적 정수]]에 의해 이 곱은 정수를 옮긴 수입니다. 절댓값이 $1$보다 작은 정수는 $0$뿐이고, 곱이 $0$이면 $\alpha = 0$입니다.

평균이 아니라 합이었다면 이 논법은 통하지 않습니다. 합의 절댓값은 $1$보다 클 수 있기 때문입니다. $n$으로 나누어 절댓값을 $1$ 이하로 누른 것이 핵심입니다.

## 증명

:::idea
⇐ 방향은 $0$과 1 의 거듭제곱근이 대수적 정수라는 것입니다. ⇒ 방향은 모두 같지 않다고 두고, 원분체의 자기동형 전체에 대한 $\sigma(\alpha)$의 곱이 절댓값이 $1$보다 작은 정수임을 보여 $\alpha = 0$을 얻습니다. 곱의 절댓값을 누르는 데는 인수의 개수에 대한 귀납을 씁니다.
:::

:::hint
$E = \iota(\mathbb{Q})(\omega_m)$, $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$로 두고, $G$의 원소가 $k$개인 부분집합 $B$마다 $\bigl|\prod_{\sigma \in B} \sigma(\alpha)\bigr| \le 1$임을 $k$에 대한 귀납으로 보이십시오.
:::

:::proof
$0 < n$이므로 [[complex-field|복소수체]]의 (2)의 (i)에 의해 $\iota(n) \ne 0$이고 $\alpha$가 정해진다.

**(2).** $s = 0$이면 $\alpha = \iota(n)^{-1} \cdot 0 = 0$이고, $\alpha = 0$이면 $s = \iota(n)\,\alpha = 0$이다. 둘째 문장은 [[average-of-roots-of-unity|1 의 거듭제곱근의 평균]]의 (4)와 (3)이다.

**(1)의 ⇐.** $s = 0$이면 (2)에 의해 $\alpha = 0$이고, [[algebraic-integer|대수적 정수]]의 (5)의 (i)에 의해 $0$은 대수적 정수이다. $\varepsilon_1 = \cdots = \varepsilon_n$이면 (2)에 의해 $\alpha = \varepsilon_1 \in \mu_m$이고, 대수적 정수의 (5)의 (ii)에 의해 대수적 정수이다.

**(1)의 ⇒.** $\alpha$가 대수적 정수이고 $\varepsilon_1 = \cdots = \varepsilon_n$이 아니라 하자. $s = 0$임을 보인다. $E = \iota(\mathbb{Q})(\omega_m)$을 $m$번째 원분체([[cyclotomic-field|원분체]]), $G = \operatorname{Aut}(E/\iota(\mathbb{Q}))$로 두고, 아래에서 "자기동형 항목"은 [[galois-conjugates-of-algebraic-integers|원분체의 자기동형과 대수적 정수]]를 가리킨다.

*$\alpha$는 $E$의 원소이다.* 자기동형 항목의 (1)의 (iii)에 의해 모든 $\varepsilon_k$는 $E$의 원소이다. [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)에 의해 $\iota(n) \in E$이고, [[subfield|부분체]]의 (3)의 (i)과 (iii)에 의해 $E$에서의 역원과 유한 합은 $\mathbb{C}$에서의 것과 같다. 따라서 $s \in E$이고 $\alpha = \iota(n)^{-1}s \in E$이다.

*모든 $\sigma \in G$에서 $|\sigma(\alpha)| \le 1$이다.* $\sigma \in G$라 하자. $\sigma$는 $\iota(\mathbb{Q})$의 원소를 고정하므로 $\sigma(\iota(n)) = \iota(n)$이고, [[automorphism-group-of-extension|확대의 자기동형군]]의 (2)에 의해 $\sigma(\iota(n)^{-1}) = \sigma(\iota(n))^{-1} = \iota(n)^{-1}$이다. $\sigma$는 덧셈군의 준동형이므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 $\sigma(s) = \sum_{k=1}^{n} \sigma(\varepsilon_k)$이다. 따라서
$$
\sigma(\alpha) = \iota(n)^{-1} \sum_{k=1}^{n} \sigma(\varepsilon_k)
$$
이다. 자기동형 항목의 (1)의 (iii)에 의해 $\sigma(\varepsilon_k) \in \sigma(\mu_m) = \mu_m$이므로, 1 의 거듭제곱근의 평균의 (4)와 (3)을 열 $\sigma(\varepsilon_1), \dots, \sigma(\varepsilon_n)$에 쓰면 $|\sigma(\alpha)| \le 1$이다.

*$|\alpha| < 1$이다.* $\varepsilon_1 = \cdots = \varepsilon_n$이 아니므로 1 의 거듭제곱근의 평균의 (4)와 (3)에 의해 그렇다.

*부분곱의 어림.* $0$ 이상인 정수 $k$에 대한 다음 명제 $Q(k)$를 [[mathematical-induction|수학적 귀납법]]으로 보인다.

> $Q(k)$: $B \subseteq G$이고 $B$가 원소를 $k$개 가지면 $\bigl|\prod_{\sigma \in B} \sigma(\alpha)\bigr| \le 1$이다.

여기서 곱은 [[product-over-a-finite-set-in-a-commutative-ring|유한집합 위의 곱]]을 체 $E$에서 쓴 것이고, 같은 항목의 (5)의 (ii)에 의해 $\mathbb{C}$에서 계산한 곱과 같다($E$는 $1 \in E$인 $\mathbb{C}$의 부분환이다). $k = 0$이면 $B = \emptyset$이고 곱의 (1)의 (ii)에 의해 곱은 $1$이며 $|1| = 1$이다. $Q(k)$를 가정하고 $B \subseteq G$가 원소를 $k + 1$개 가진다고 하자. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $B$의 원소 $t$가 있고 $B - \{t\}$는 원소를 $k$개 갖는다. 곱의 (6)의 (iii)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해
$$
\begin{aligned}
&\Bigl|\prod_{\sigma \in B} \sigma(\alpha)\Bigr| \\
&= \Bigl|\prod_{\sigma \in B - \{t\}} \sigma(\alpha)\Bigr|\,|t(\alpha)|
\end{aligned}
$$
이다. 오른쪽의 두 실수는 복소수의 절댓값의 (1)에 의해 $0$ 이상이고, $Q(k)$와 앞 단계에 의해 각각 $1$ 이하이므로, [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)에 의해 그 곱은 $1 \cdot 1 = 1$ 이하이다. 이것이 $Q(k + 1)$이다.

*곱은 $0$이다.* 자기동형 항목의 (3)처럼 $P = \prod_{\sigma \in G} \sigma(\alpha)$로 두자. 자기동형 항목의 (4)에 의해 $P = \bigl(\prod_{\sigma \in G - \{i_E\}} \sigma(\alpha)\bigr)\,\alpha$이다. $G - \{i_E\}$는 유한집합 $G$의 부분집합이므로 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]), 부분곱의 어림에 의해 $a = \bigl|\prod_{\sigma \in G - \{i_E\}} \sigma(\alpha)\bigr|$는 $0 \le a \le 1$이다. 복소수의 절댓값의 (3)에 의해 $|P| = a\,|\alpha|$이고, $0 \le |\alpha|$이므로 순서의 성질의 (4)의 (iii)에 의해 $|P| \le 1 \cdot |\alpha| = |\alpha| < 1$이다(순서의 성질의 (1)의 (v)).

한편 $\alpha$는 대수적 정수이므로 자기동형 항목의 (3)의 (ii)에 의해 $P = \iota(c)$인 정수 $c$가 있다. 복소수의 절댓값의 (5)에 의해 $|c| = |\iota(c)| = |P| < 1$이고, [[absolute-value|절댓값]]의 (7)에 의해 $-1 < c < 1$이다. 순서의 성질의 (10)에 의해 이것을 정수의 부등식으로 읽고 [[prime-number|소수]]의 (Z1)을 쓰면, $-1 < c$에서 $0 \le c$이고 $c < 1$에서 $c + 1 \le 1$, 곧 $c \le 0$이다(순서의 성질의 (2)의 (ii)). 순서의 성질의 (1)의 (ii)에 의해 $c = 0$이므로 $P = \iota(0) = 0$이다.

*결론.* 자기동형 항목의 (4)에 의해 $\alpha = 0$이고, (2)에 의해 $s = 0$이다.

**(3).** (1)의 대우이다.
:::

## 예시와 반례

:::example[1 의 세제곱근 셋]
$\omega = \omega_3$으로 두면 $1$, $\omega$, $\omega^2$은 $\mu_3$의 서로 다른 원소이고, [[roots-of-unity|1 의 n제곱근]]의 (6)에 의해 합은 $0$입니다. 그래서 평균은 $0$이고 대수적 정수입니다. (1)의 "$s = 0$" 경우입니다.
:::

:::example[1, 1, −1 의 평균]
$n = 3$, $m = 2$이고 $\varepsilon_1 = \varepsilon_2 = 1$, $\varepsilon_3 = -1$이면 $s = 1 \ne 0$이고 세 수가 모두 같지는 않으므로, (3)에 의해 $\alpha = \iota(3)^{-1}$은 대수적 정수가 아닙니다. 이 경우는 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (2)로도 바로 확인됩니다. $\alpha = \iota(1)/\iota(3)$이고 $3$은 $1$을 나누지 않습니다.
:::

:::counterexample[나누기 전의 합은 늘 대수적 정수이다]
$n$으로 나누지 않은 합 $s$는 대수적 정수의 합이므로 늘 대수적 정수입니다. 예를 들어 $1 + \omega_3 = -\omega_3^2$은 대수적 정수이고 $0$이 아니며 $1 \ne \omega_3$입니다. 그러나 그 평균 $\iota(2)^{-1}(1 + \omega_3)$은 (3)에 의해 대수적 정수가 아니고, 실제로 절댓값이 $\tfrac{1}{2}$입니다. 이 정리는 합이 아니라 평균에 대한 것입니다.
:::

## 확인 질문

:::check[1 과 −1 의 평균은 대수적 정수인가?]
네. 합이 $0$이므로 (2)에 의해 평균은 $0$이고, (1)에 의해 대수적 정수입니다. 두 수가 같지 않아도 합이 $0$이면 됩니다.
:::

:::check[i, i, −i 의 평균은 대수적 정수인가?]
아닙니다. $s = i \ne 0$이고 세 수가 모두 같지는 않으므로 (3)에 의해 $\alpha = \iota(3)^{-1}i$는 대수적 정수가 아닙니다.
:::
