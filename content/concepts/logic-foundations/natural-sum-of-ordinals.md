---
title: 자연합
title_en: "Natural Sum of Ordinals"
aliases: [헤센베르크 합, 서수의 자연합, natural sum, Hessenberg sum]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "두 서수의 칸토어 표준형에서 같은 지수의 계수를 더해 자연합을 정하고, 자연합이 교환법칙과 결합법칙을 만족하고 양쪽 자리에서 모두 엄격하게 순서를 지킨다는 것과, 유한집합으로 번호 붙은 서수들의 자연합을 다룬다."
requires: [cantor-normal-form, comparison-of-cantor-normal-forms, self-pairing-set, order-type-in-a-hartogs-set, nested-hartogs-sets, finite-ordinals-and-omega, ordinal-addition, ordinal-multiplication, ordinal-exponentiation, normal-functions-on-well-ordered-sets, finite-set, subset-of-finite-set, number-of-elements-is-unique, sum-over-a-finite-set, mathematical-induction]
sources:
  - ref: afp-ordinals-goodstein-hydra
    loc: "zero_hmultiset, plus_hmultiset, HMSet_plus, hmsetmset_plus, Hereditary_Multiset.thy:127, 141, 152, 158; cancel_comm_monoid_add, ordered_cancel_comm_monoid_add, ordered_ab_semigroup_add_imp_le 인스턴스, Hereditary_Multiset.thy:124–150, 186–191"
    checked: original
    note: "출처는 ε₀ 보다 작은 서수를 유전적인 중복집합으로 나타내고 그 합을 중복집합의 합으로 정한다. 중복집합의 합은 같은 원소의 개수를 더하는 것이므로, 표준형의 같은 지수의 계수를 더하는 이 항목의 정의에 대응한다. 교환법칙, 결합법칙, 소거와 순서를 지킨다는 것은 세 인스턴스로 적혀 있고 (1), (2)와 겹친다. 이 항목은 X 의 모든 서수에서 정하고, 성질은 계수 함수의 비교로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하자. 칸토어 표준형, 지수, 계수 함수 $\operatorname{dig}_\alpha$, 집합 $\mathcal{D}(X)$는 [[cantor-normal-form|칸토어 표준형]]의 것이고, $H(X)$의 순서와 $0$은 [[order-type-in-a-hartogs-set|순서형과 서수]], 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. 유한집합과 원소의 개수 $|I|$는 [[finite-set|유한집합과 원소의 개수]]와 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이고, 유한집합 위의 정수의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**자연합.** $\alpha, \beta \in H(X)$일 때 모든 $\xi \in H(X)$에서
$$
\begin{aligned}
&\operatorname{dig}_{\alpha \mathbin{\natural} \beta}(\xi) \\
&\quad = \operatorname{dig}_\alpha(\xi) + \operatorname{dig}_\beta(\xi)
\end{aligned}
$$
인 $X$의 서수 $\alpha \mathbin{\natural} \beta$가 정확히 하나 있다. 이것을 $\alpha$와 $\beta$의 **자연합**(natural sum)이라 한다.

**유한 개의 자연합.** $I$가 유한집합이고 $\alpha : I \to H(X)$가 함수일 때, $\alpha(i)$를 $\alpha_i$로 쓰고, 모든 $\xi \in H(X)$에서
$$
\operatorname{dig}_{\natural_{i \in I} \alpha_i}(\xi) = \sum_{i \in I} \operatorname{dig}_{\alpha_i}(\xi)
$$
인 $X$의 서수 $\natural_{i \in I} \alpha_i$가 정확히 하나 있다. 이것을 $\alpha_i$들의 $I$ 위의 자연합이라 한다.

다음이 성립한다. 아래에서 $\alpha, \beta, \gamma, \delta \in H(X)$이다.

1. (교환법칙, 결합법칙, $0$) $\alpha \mathbin{\natural} \beta = \beta \mathbin{\natural} \alpha$, $(\alpha \mathbin{\natural} \beta) \mathbin{\natural} \gamma = \alpha \mathbin{\natural} (\beta \mathbin{\natural} \gamma)$, $\alpha \mathbin{\natural} 0 = \alpha$이다.
2. (순서) $\beta \prec \gamma$인 것은 정확히 $\alpha \mathbin{\natural} \beta \prec \alpha \mathbin{\natural} \gamma$일 때이고, $\beta = \gamma$인 것은 정확히 $\alpha \mathbin{\natural} \beta = \alpha \mathbin{\natural} \gamma$일 때이다.
3. (합과의 비교) $\alpha + \beta \preceq \alpha \mathbin{\natural} \beta$이다. $\alpha$의 모든 지수가 $\beta$의 모든 지수 이상이면 $\alpha + \beta = \alpha \mathbin{\natural} \beta$이다. 특히 $n$이 $0$ 이상인 정수이면 $\alpha \mathbin{\natural} n = \alpha + n$이다.
4. (거듭제곱 아래에서 닫혀 있다) $\alpha \prec \omega^\delta$이고 $\beta \prec \omega^\delta$이면 $\alpha \mathbin{\natural} \beta \prec \omega^\delta$이다.
5. (유한 개의 자연합의 계산) $I$, $J$가 유한집합이고 $\alpha : I \to H(X)$가 함수라 하자.
   - (i) $\natural_{i \in \emptyset} \alpha_i = 0$이고, $k \in I$이면 $\natural_{i \in I} \alpha_i = \alpha_k \mathbin{\natural} \bigl(\natural_{i \in I - \{k\}} \alpha_i\bigr)$이다.
   - (ii) $\varphi : J \to I$가 전단사이면 $\natural_{l \in J} \alpha_{\varphi(l)} = \natural_{i \in I} \alpha_i$이다.
   - (iii) $\alpha' : I \to H(X)$도 함수이고 모든 $i \in I$에서 $\alpha_i \preceq \alpha'_i$이면 $\natural_{i \in I} \alpha_i \preceq \natural_{i \in I} \alpha'_i$이다. 여기에 더해 $\alpha_k \prec \alpha'_k$인 $k \in I$가 있으면 $\natural_{i \in I} \alpha_i \prec \natural_{i \in I} \alpha'_i$이다.
   - (iv) 모든 $i \in I$에서 $\alpha_i = \omega^\gamma$이면 $\natural_{i \in I} \alpha_i = \omega^\gamma \cdot |I|$이다.
   - (v) 모든 $i \in I$에서 $\alpha_i \prec \omega^\delta$이면 $\natural_{i \in I} \alpha_i \prec \omega^\delta$이다.
6. (집합을 키우기) $Y$도 짝지을 수 있는 집합이고 $|X| \le |Y|$이면, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j = j_{X,Y}$에 대하여 $j(\alpha \mathbin{\natural} \beta) = j(\alpha) \mathbin{\natural} j(\beta)$이다.
:::

:::english
Let $X$ be a self-pairing set. Cantor normal forms, exponents, the coefficient function $\operatorname{dig}_\alpha$ and the set $\mathcal{D}(X)$ are as in the entry on Cantor normal forms. The order of $H(X)$, $0$, finite ordinals, $\omega$, finite sets, the number of elements $|I|$ and sums of integers over a finite set are as in the entries cited above.

For $\alpha, \beta \in H(X)$ there is exactly one ordinal $\alpha \mathbin{\natural} \beta$ of $X$ with
$$
\begin{aligned}
&\operatorname{dig}_{\alpha \mathbin{\natural} \beta}(\xi) \\
&\quad = \operatorname{dig}_\alpha(\xi) + \operatorname{dig}_\beta(\xi)
\end{aligned}
$$
for all $\xi \in H(X)$. It is called the **natural sum** of $\alpha$ and $\beta$.

If $I$ is a finite set and $\alpha : I \to H(X)$ is a function, write $\alpha_i$ for $\alpha(i)$. There is exactly one ordinal $\natural_{i \in I} \alpha_i$ of $X$ with
$$
\operatorname{dig}_{\natural_{i \in I} \alpha_i}(\xi) = \sum_{i \in I} \operatorname{dig}_{\alpha_i}(\xi)
$$
for all $\xi \in H(X)$. It is called the natural sum of the $\alpha_i$ over $I$.

The following hold for $\alpha, \beta, \gamma, \delta \in H(X)$.

1. (Commutativity, associativity, $0$) $\alpha \mathbin{\natural} \beta = \beta \mathbin{\natural} \alpha$, $(\alpha \mathbin{\natural} \beta) \mathbin{\natural} \gamma = \alpha \mathbin{\natural} (\beta \mathbin{\natural} \gamma)$ and $\alpha \mathbin{\natural} 0 = \alpha$.
2. (Order) $\beta \prec \gamma$ exactly when $\alpha \mathbin{\natural} \beta \prec \alpha \mathbin{\natural} \gamma$, and $\beta = \gamma$ exactly when $\alpha \mathbin{\natural} \beta = \alpha \mathbin{\natural} \gamma$.
3. (Comparison with the sum) $\alpha + \beta \preceq \alpha \mathbin{\natural} \beta$. If every exponent of $\alpha$ is at least every exponent of $\beta$, then $\alpha + \beta = \alpha \mathbin{\natural} \beta$. In particular $\alpha \mathbin{\natural} n = \alpha + n$ for every integer $n \ge 0$.
4. (Closed below powers) If $\alpha \prec \omega^\delta$ and $\beta \prec \omega^\delta$, then $\alpha \mathbin{\natural} \beta \prec \omega^\delta$.
5. (Computing finite natural sums) Let $I$, $J$ be finite sets and $\alpha : I \to H(X)$ a function.
   - (i) $\natural_{i \in \emptyset} \alpha_i = 0$, and $\natural_{i \in I} \alpha_i = \alpha_k \mathbin{\natural} \bigl(\natural_{i \in I - \{k\}} \alpha_i\bigr)$ if $k \in I$.
   - (ii) If $\varphi : J \to I$ is a bijection, then $\natural_{l \in J} \alpha_{\varphi(l)} = \natural_{i \in I} \alpha_i$.
   - (iii) If $\alpha' : I \to H(X)$ is also a function and $\alpha_i \preceq \alpha'_i$ for all $i \in I$, then $\natural_{i \in I} \alpha_i \preceq \natural_{i \in I} \alpha'_i$. If moreover $\alpha_k \prec \alpha'_k$ for some $k \in I$, then $\natural_{i \in I} \alpha_i \prec \natural_{i \in I} \alpha'_i$.
   - (iv) If $\alpha_i = \omega^\gamma$ for all $i \in I$, then $\natural_{i \in I} \alpha_i = \omega^\gamma \cdot |I|$.
   - (v) If $\alpha_i \prec \omega^\delta$ for all $i \in I$, then $\natural_{i \in I} \alpha_i \prec \omega^\delta$.
6. (Enlarging the set) If $Y$ is also a self-pairing set with $|X| \le |Y|$, then for the map $j = j_{X,Y}$ of the entry on enlarging the set, $j(\alpha \mathbin{\natural} \beta) = j(\alpha) \mathbin{\natural} j(\beta)$.
:::

## 직관

서수의 합에서는 앞에 더한 작은 항이 사라집니다. $1 + \omega = \omega$에서 $1$은 흔적도 남기지 않습니다. 자연합은 아무것도 버리지 않는 덧셈입니다. 두 표준형의 항을 한데 모아 큰 지수부터 다시 늘어놓고 같은 지수의 계수를 더합니다. 다항식을 더하는 것과 같습니다.

버리는 것이 없으므로 더하는 차례가 상관없고, 어느 한쪽을 조금이라도 줄이면 결과도 반드시 줄어듭니다. 서수의 합에는 없는 성질입니다. $0 \prec 1$이지만 $0 + \omega = 1 + \omega$입니다. 그래서 여러 조각으로 된 것의 크기를 서수 하나로 재면서 "조각 하나가 작아지면 전체도 작아진다"고 말하고 싶을 때 자연합을 씁니다. [[hydra-theorem|히드라 정리]]가 그런 경우입니다.

대신 자연합은 줄을 이어 붙이는 것처럼 두 줄의 모양에서 바로 그려지지 않고, 극한에서 새로 뛸 수 있습니다. 아래 반례가 그것을 보입니다.

## 증명

:::idea
서수와 계수 함수는 하나씩 대응하고, 순서는 계수가 다른 가장 높은 자리에서 정해집니다. 자연합은 계수 함수를 자리마다 더한 것이므로 모든 성질이 정수의 덧셈의 성질로 바뀝니다.
:::

:::proof
"표준 (n)"은 [[cantor-normal-form|칸토어 표준형]], "계산 (n)"은 [[comparison-of-cantor-normal-forms|표준형의 비교와 계산]], "유한합 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호이다. 표준 (5)에 의해 계수 함수가 같은 두 서수는 같고, $\mathcal{D}(X)$의 원소는 모두 어떤 서수의 계수 함수이다.

**정의가 뜻을 갖는다는 것.** $I$에서 $\{n \in \mathbb{Z} : n \ge 0\}$으로의 함수의 $I$ 위의 합은 $|I|$에 대한 [[mathematical-induction|귀납법]]과 유한합 (1)의 (ii), (iii), (5)의 (ii)에 의해 $0$ 이상인 정수이다. 이 합이 $0$이 아니면 $0$이 아닌 항이 있다(유한합 (4)의 (iv)). 따라서 $\xi$에서의 값이 $\sum_{i \in I} \operatorname{dig}_{\alpha_i}(\xi)$인 함수가 $0$이 아닌 자리는 $\alpha_i$들의 지수 가운데 있다. 지수의 집합은 유한집합이므로 $|I|$에 대한 귀납법과 유한합 (5)의 (iv)에 의해 그 합집합도 유한집합이고, 그 부분집합도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). 그러므로 이 함수는 $\mathcal{D}(X)$에 속하고, 표준 (5)에 의해 이것을 계수 함수로 갖는 서수가 정확히 하나 있다. 두 서수의 경우는 $\operatorname{dig}_\alpha + \operatorname{dig}_\beta$가 $0$이 아닌 자리가 두 유한집합의 합집합에 든다는 것에서 같은 방법으로 나온다.

**1의 증명.** 세 등식의 양쪽의 계수 함수가 정수의 덧셈의 교환법칙, 결합법칙, $a + 0 = a$에 의해 같다. $\operatorname{dig}_0$의 값은 모두 $0$이다.

**2의 증명.** $\beta \ne \gamma$라 하자. $\alpha \mathbin{\natural} \beta$와 $\alpha \mathbin{\natural} \gamma$의 계수 함수는 $\operatorname{dig}_\beta$와 $\operatorname{dig}_\gamma$에 자리마다 같은 정수를 더한 것이다. 따라서 앞의 둘이 다른 자리는 뒤의 둘이 다른 자리와 같고, 그 가운데 가장 큰 자리에서의 대소도 같다. 계산 (1)의 (i)에 의해 $\alpha \mathbin{\natural} \beta \ne \alpha \mathbin{\natural} \gamma$이고, $\beta \prec \gamma$인 것은 정확히 $\alpha \mathbin{\natural} \beta \prec \alpha \mathbin{\natural} \gamma$일 때이다. $\beta = \gamma$이면 두 자연합이 같다.

**3의 증명.** $\beta = 0$이면 $\alpha + 0 = \alpha = \alpha \mathbin{\natural} 0$이다. $\beta \ne 0$이라 하고 $\beta$의 첫 지수를 $\eta$라 하자. $\operatorname{dig}_\beta$는 $\eta$보다 큰 자리에서 $0$이므로, 계산 (2)에 의해 $\alpha + \beta$와 $\alpha \mathbin{\natural} \beta$의 계수는 $\xi \succeq \eta$인 자리에서 같다. $\xi \prec \eta$이면 앞의 것은 $\operatorname{dig}_\beta(\xi)$이고 뒤의 것은 $\operatorname{dig}_\alpha(\xi) + \operatorname{dig}_\beta(\xi)$이므로 앞의 것이 뒤의 것 이하이다. 두 서수가 다르면 계수가 다른 가장 큰 자리에서 앞의 것이 작으므로 계산 (1)의 (i)에 의해 $\alpha + \beta \prec \alpha \mathbin{\natural} \beta$이다.

$\alpha$의 모든 지수가 $\eta$ 이상이면 $\xi \prec \eta$인 자리에서 $\operatorname{dig}_\alpha(\xi) = 0$이므로 두 계수 함수가 같다. $n \ge 1$이면 $n$의 지수는 $0$뿐이고(계산 (3)) 모든 지수는 $0$ 이상이며, $n = 0$이면 지수가 없으므로 마지막 문장이 나온다.

**4의 증명.** $\alpha \mathbin{\natural} \beta$의 지수는 $\alpha$의 지수이거나 $\beta$의 지수이다. 표준 (4)에 의해 이것들은 모두 $\delta$보다 작고, 다시 표준 (4)에 의해 $\alpha \mathbin{\natural} \beta \prec \omega^\delta$이다.

**5의 증명.** (i) 첫 등식은 유한합 (1)의 (ii), 둘째 등식은 유한합 (5)의 (ii)와 (1)의 (iii)이다. (ii)는 유한합 (3)이다.

(iii) 첫 문장을 $|I|$에 대한 귀납법으로 보인다. $I = \emptyset$이면 양쪽이 $0$이다. $k \in I$이면 귀납 가정에 의해 $\natural_{i \in I - \{k\}} \alpha_i \preceq \natural_{i \in I - \{k\}} \alpha'_i$이고, (i), (1), (2)에 의해
$$
\begin{aligned}
\natural_{i \in I} \alpha_i &= \alpha_k \mathbin{\natural} \bigl(\natural_{i \in I - \{k\}} \alpha_i\bigr) \\
&\preceq \alpha'_k \mathbin{\natural} \bigl(\natural_{i \in I - \{k\}} \alpha_i\bigr) \\
&\preceq \alpha'_k \mathbin{\natural} \bigl(\natural_{i \in I - \{k\}} \alpha'_i\bigr) \\
&= \natural_{i \in I} \alpha'_i
\end{aligned}
$$
이다. $\alpha_k \prec \alpha'_k$이면 첫 부등호가 (1)과 (2)에 의해 엄격하므로 둘째 문장이 나온다.

(iv) $\omega^\gamma$의 계수 함수는 $\gamma$에서 $1$이고 다른 자리에서 $0$이다. 따라서 자연합의 계수 함수는 $\gamma$에서 $|I|$이고 다른 자리에서 $0$이다(유한합 (4)의 (iv)). $|I| \ge 1$이면 이것은 $\omega^\gamma \cdot |I|$의 계수 함수이고, $|I| = 0$이면 양쪽이 $0$이다.

(v) $\omega^\delta \ne 0$이므로 $I = \emptyset$이면 성립하고, 원소가 하나 늘 때마다 (i)과 (4)를 쓰면 $|I|$에 대한 귀납법으로 나온다.

**6의 증명.** 표준 (6)에 의해, $\alpha$의 지수 $\xi$마다 $\operatorname{dig}_{j(\alpha)}(j(\xi)) = \operatorname{dig}_\alpha(\xi)$이고 $j(\alpha)$의 지수는 모두 $j(\xi)$ 꼴이다. $j$는 단사이므로 모든 $\xi \in H(X)$에서 이 등식이 성립하고, $j$의 상에 들지 않는 자리에서 $\operatorname{dig}_{j(\alpha)}$의 값은 $0$이다. $\beta$와 $\alpha \mathbin{\natural} \beta$에서도 그렇다. 따라서 $j(\alpha \mathbin{\natural} \beta)$와 $j(\alpha) \mathbin{\natural} j(\beta)$의 계수 함수가 같다.
:::

## 예시와 반례

:::example[합과 자연합]
$\alpha = \omega + 1$, $\beta = \omega^2 + \omega \cdot 2$라 합시다. 자연합은 $\alpha \mathbin{\natural} \beta = \omega^2 + \omega \cdot 3 + 1$입니다. 두 합은 $\alpha + \beta = \omega^2 + \omega \cdot 2$와 $\beta + \alpha = \omega^2 + \omega \cdot 3 + 1$입니다. 이 경우 $\beta + \alpha$는 자연합과 같고 $\alpha + \beta$는 그보다 작습니다.
:::

:::example[두 합이 모두 자연합보다 작은 경우]
$\alpha = \omega^2 + 1$, $\beta = \omega + 1$이라 합시다. $\alpha + \beta = \omega^2 + \omega + 1$이고 $\beta + \alpha = \omega^2 + 1$이며 $\alpha \mathbin{\natural} \beta = \omega^2 + \omega + 2$입니다. 어느 차례로 더해도 앞에 오는 서수의 $1$이 사라집니다.
:::

:::counterexample[자연합은 정규함수가 아니다]
$\beta$를 $1 \mathbin{\natural} \beta$로 보내는 함수는 엄격하게 순서를 지키지만 [[normal-functions-on-well-ordered-sets|정규함수]]가 아닙니다. $n \prec \omega$이면 $1 \mathbin{\natural} n = n + 1$이고 이 값들의 상한은 $\omega$인데, $1 \mathbin{\natural} \omega = \omega + 1$입니다. 극한 서수에서의 값이 앞의 값들의 상한보다 큽니다.
:::

## 확인 질문

:::check[$(\omega^\omega + \omega \cdot 2) \mathbin{\natural} (\omega^3 + \omega + 5)$는?]
$\omega^\omega + \omega^3 + \omega \cdot 3 + 5$입니다. 지수 $\omega, 3, 1, 0$의 차례로 놓고 지수 $1$의 계수를 더했습니다.
:::

:::check[$\alpha \mathbin{\natural} \beta = \alpha$이면 $\beta$는?]
$0$입니다. $\alpha \mathbin{\natural} \beta = \alpha \mathbin{\natural} 0$이므로 (2)에 의해 $\beta = 0$입니다. 서수의 합에서는 $\beta + \omega = \omega$인 $\beta$가 여럿 있습니다.
:::
