---
title: 정렬할 수 있는 무한집합의 제곱
title_en: "The Square of an Infinite Well-Orderable Set"
aliases: [헤센베르크 정리, 무한 기수의 제곱, κ × κ = κ, Hessenberg's theorem]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "무한 기수 κ 앞의 서수 전체 K 에서 K × K 의 정준 순서가 K 와 순서동형이라는 것을 초한 귀납법으로 증명하고, 이로부터 정렬할 수 있는 무한집합 W 가 W × W 와 크기가 같다는 것을 선택 공리 없이 얻는다."
requires: [order-type-in-a-hartogs-set, initial-ordinals, canonical-order-on-pairs, comparing-cardinalities, equal-cardinality, well-ordered-set, self-pairing-set, cardinality-of-products-and-function-sets, consequences-of-cantor-bernstein, finite-ordinals-and-omega, transfinite-induction, successor-limit-and-supremum-of-ordinals, comparison-of-well-ordered-sets]
sources:
  - ref: open-logic-project-text
    loc: "Simplifying Addition and Multiplication 절의 보조정리 alphatimesalpha, content/set-theory/card-arithmetic/simp.tex:63–98"
    checked: original
    note: "출처는 성립하지 않는 가장 작은 무한 서수를 잡아 모순을 얻는다. 여기서는 같은 계산을 기수에 대한 초한 귀납법으로 적고, 순서형이 κ 라는 것까지 진술에 넣었다."
  - ref: mathlib4-set-theory
    loc: "mul_eq_self, SetTheory/Cardinal/Arithmetic.lean:41–67"
    checked: original
    note: "출처도 정준 순서의 앞부분이 작은 집합의 제곱 안에 든다는 것과 귀납법으로 c · c = c 를 증명하고, 앞부분이 유한한 경우를 따로 다룬다."
  - ref: stacks-project-sets
    loc: "Cardinality 절(태그 000D), sets.tex:166–170"
    checked: original
    note: "출처는 무한 기수 κ, λ 의 곱이 둘 가운데 큰 쪽이라고 증명 없이 적는다. 두 기수가 같은 경우가 (2)이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$의 서수, $\operatorname{ot}_X$, $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]], $X$의 무한 기수는 [[initial-ordinals|초기 서수와 기수]], 정준 순서 $\preceq_{\mathrm{can}}$은 [[canonical-order-on-pairs|순서쌍의 정준 순서]]의 것이다. 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이고, 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 짝지을 수 있는 집합은 [[self-pairing-set|짝지을 수 있는 집합]]의 것이다. 다음이 성립한다.

1. (무한 기수의 제곱) $X$가 집합이고 $\kappa$가 $X$의 무한 기수이며 $K = H(X)_{\prec \kappa}$이면, $(K \times K, \preceq_{\mathrm{can}})$은 $(K, \preceq)$와 순서동형이다. 따라서 $|K \times K| = |K|$이고 $\operatorname{ot}_X(K \times K, \preceq_{\mathrm{can}}) = \kappa$이다.
2. (무한 정렬가능 집합의 제곱) $W$가 무한집합이고 $W$를 정렬할 수 있으면 $|W \times W| = |W|$이다. 따라서 $W$는 짝지을 수 있는 집합이다.
3. (정렬할 수 없어도 되는 꼴) $X$가 $|\mathbb{N}| \le |X|$인 집합이고 $\alpha, \beta \in H(X)$이면 $|H(X)_{\prec \alpha} \times H(X)_{\prec \beta}| \le |X|$이다. 여기서는 $X$를 정렬할 수 있다고도, $|X \times X| \le |X|$라고도 가정하지 않는다.
:::

:::english
The ordinals of $X$, $\operatorname{ot}_X$ and $H(X)_{\prec \alpha}$ are as in the entry on order types and ordinals, infinite cardinals of $X$ as in the entry on initial ordinals, the canonical order $\preceq_{\mathrm{can}}$ as in the entry on the canonical order of pairs, and self-pairing sets as in the entry of that name. The following hold.

1. (The square of an infinite cardinal) If $X$ is a set, $\kappa$ is an infinite cardinal of $X$ and $K = H(X)_{\prec \kappa}$, then $(K \times K, \preceq_{\mathrm{can}})$ is order-isomorphic to $(K, \preceq)$. Hence $|K \times K| = |K|$ and $\operatorname{ot}_X(K \times K, \preceq_{\mathrm{can}}) = \kappa$.
2. (The square of an infinite well-orderable set) If $W$ is infinite and well-orderable, then $|W \times W| = |W|$. Hence $W$ is a self-pairing set.
3. (A form without well-orderability) If $X$ is a set with $|\mathbb{N}| \le |X|$ and $\alpha, \beta \in H(X)$, then $|H(X)_{\prec \alpha} \times H(X)_{\prec \beta}| \le |X|$. Here neither well-orderability of $X$ nor $|X \times X| \le |X|$ is assumed.
:::

## 직관

자연수의 순서쌍에 번호를 매길 수 있는 것은, 정사각형을 키워 가며 세면 어느 쌍에 이르기까지 유한 개만 세면 되기 때문입니다. 유한 개라는 말을 "$\mathbb{N}$보다 적은 수"로 읽으면, 같은 생각을 더 큰 기수로 옮길 수 있습니다.

$\kappa$가 무한 기수이고 $K$가 $\kappa$ 앞의 서수 전체라 합시다. $K \times K$를 정준 순서로 세면, 쌍 $(x, y)$에 이르기까지 지나는 쌍은 $K$의 어떤 앞부분 $M$의 제곱 안에 들어 있습니다. $\kappa$가 기수이므로 $M$은 $K$보다 작습니다. $M$의 크기에서 이미 제곱이 커지지 않는다는 것을 알고 있으면 $M \times M$도 $K$보다 작습니다. 그러므로 줄 $K \times K$의 어느 자리에서 뒤를 돌아보아도 $K$보다 적은 쌍만 있고, 이 줄은 $K$보다 길 수 없습니다.

작은 크기에서 큰 크기로 올라가는 이 논증이 초한 귀납법입니다. 단사를 하나씩 고르는 일이 없으므로 선택 공리는 필요하지 않고, 대신 정렬할 수 있다는 가정이 들어갑니다.

## 증명

:::idea
$\kappa$보다 작은 무한 기수에서 (1)이 성립한다고 하고, $K \times K$의 정준 순서에서 어느 쌍 앞에 오는 쌍들도 $K$보다 작은 크기라는 것을 보입니다. 정렬집합의 비교 정리에 의해 $K \times K$는 $K$와 순서동형이거나 더 짧거나 더 긴데, 더 길면 어떤 앞부분이 $K$와 크기가 같아지고, 더 짧으면 $K \times K$가 $K$보다 작아집니다. 둘 다 있을 수 없습니다.
:::

:::proof
아래에서 "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "기수 (n)"은 [[initial-ordinals|초기 서수와 기수]], "정준 (n)"은 [[canonical-order-on-pairs|순서쌍의 정준 순서]], "곱 (n)"은 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]], "따름 (n)"은 [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름정리]]의 번호이다.

먼저 다음을 확인한다. $F$가 유한집합이고 $|\mathbb{N}| \le |C|$이면 $|F| \le |C|$이다. $F$가 원소를 $n$개 가지면 $|F| = |\{1, \dots, n\}| \le |\mathbb{N}|$이기 때문이다. $C$가 정렬할 수 있는 무한집합이면 [[finite-ordinals-and-omega|유한 서수와 ω]]의 (4)의 (i)에 의해 $|\mathbb{N}| \le |C|$이고, $C$는 유한집합과 크기가 같지 않으므로 $|F| < |C|$이다.

**1의 증명.** $\alpha \in H(X)$에 대하여 $S_\alpha = H(X)_{\prec \alpha}$로 쓴다. 정렬집합 $H(X)$에서 "$\alpha$가 무한 기수이면 $(S_\alpha \times S_\alpha, \preceq_{\mathrm{can}})$은 $(S_\alpha, \preceq)$와 순서동형이다"를 [[transfinite-induction|초한 귀납법]]의 (1)로 보인다. $\kappa$가 무한 기수이고 $\alpha \prec \kappa$인 모든 $\alpha$에서 이것이 성립한다고 하자. $K = S_\kappa$라 하고 $K \times K$에 정준 순서를 준다.

*앞에 오는 쌍들은 $K$보다 작다.* $(x, y) \in K \times K$라 하고 그 앞에 오는 쌍 전체를 $P$, $m = \max(x, y)$라 하자. $m \prec \kappa$이고 기수 (6)에 의해 $\kappa$는 극한 서수이므로, [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (2)에 의해 $m + 1 \prec \kappa$이다. $M = S_{m + 1}$이라 하면 같은 항목의 (1)에 의해 $M = S_m \cup \{m\}$이고, 정준 (2)에 의해 $P \subseteq M \times M$이다. $\kappa$가 기수이므로 $|M| < |K|$이다.

$M$이 유한집합이면 정준 (5)에 의해 $M \times M$이 유한집합이고 $P$도 유한집합이다. $K$는 무한 정렬집합이므로 $|P| < |K|$이다.

$M$이 무한집합이면 $\mu = \operatorname{card}_X(M)$이라 하자. 기수 (1)과 (2)에 의해 $\mu$는 기수이고 $|S_\mu| = |M|$이며 $\mu \preceq m + 1 \prec \kappa$이다. $S_\mu$는 무한집합이므로 $\mu$는 무한 기수이고, 귀납 가정에 의해 $|S_\mu \times S_\mu| = |S_\mu|$이다. 곱 (1)에 의해 $|M \times M| = |S_\mu \times S_\mu| = |S_\mu| = |M|$이다. 따라서 $|P| \le |M \times M| = |M| < |K|$이고, 따름 (4)의 (ii)에 의해 $|P| < |K|$이다.

*$K \times K$와 $K$는 순서동형이다.* $K$가 $K \times K$보다 짧으면 $K$는 어떤 쌍 앞에 오는 쌍 전체 $P$와 순서동형이어서 $|K| = |P|$인데, 이는 $|P| < |K|$에 어긋난다. $K \times K$가 $K$보다 짧으면 $K \times K$는 어떤 $\alpha \prec \kappa$에 대한 $S_\alpha$와 순서동형이고 $|K \times K| = |S_\alpha| < |K|$이다. 그런데 $x$에 $(x, x)$를 대응시키는 함수는 $K$에서 $K \times K$로의 단사이므로 $|K| \le |K \times K|$이고, 이는 따름 (2)에 어긋난다. [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 (4)의 (iv)에 의해 두 정렬집합은 순서동형이다. 이로써 귀납이 끝난다.

순서동형이므로 $|K \times K| = |K| \le |X|$이고, 순서형 (1)과 (3)에 의해 $\operatorname{ot}_X(K \times K, \preceq_{\mathrm{can}}) = \operatorname{ot}_X(K) = \kappa$이다.

**2의 증명.** $\kappa = \operatorname{card}_W(W)$라 하고 $K = H(W)_{\prec \kappa}$라 하자. 기수 (1)에 의해 $\kappa$는 기수이고 $|K| = |W|$이므로 $\kappa$는 무한 기수이다. $X = W$로 둔 (1)과 곱 (1)에 의해 $|W \times W| = |K \times K| = |K| = |W|$이다. 증명의 첫머리에서 본 것처럼 $|\mathbb{N}| \le |W|$이므로 $W$는 짝지을 수 있는 집합이다.

**3의 증명.** $\alpha$와 $\beta$ 가운데 큰 것을 $\gamma$라 하고 $S = H(X)_{\prec \gamma}$라 하면 $H(X)_{\prec \alpha} \times H(X)_{\prec \beta} \subseteq S \times S$이다. $S$가 유한집합이면 정준 (5)에 의해 $S \times S$는 유한집합이고, $|\mathbb{N}| \le |X|$이므로 $|S \times S| \le |X|$이다. $S$가 무한집합이면 $S$는 정렬집합이므로 (2)와 순서형 (3)에 의해 $|S \times S| = |S| \le |X|$이다.
:::

## 예시와 반례

:::example[가산 서수의 순서쌍]
$H(\mathbb{N})$은 무한 정렬집합이므로 $|H(\mathbb{N}) \times H(\mathbb{N})| = |H(\mathbb{N})|$입니다. 가산 서수 두 개의 쌍은 가산 서수 하나로 나타낼 수 있다는 뜻입니다.

$X = \mathbb{N}$, $\kappa = \omega$로 두면 (1)은 유한 서수의 쌍을 정준 순서로 세운 줄이 $\omega$라는 것입니다. 이때 $K$는 $(\mathbb{Z}_{\ge 0}, \le)$와 순서동형이므로, 번호는 [[canonical-order-on-pairs|순서쌍의 정준 순서]]의 (4)의 식으로 적을 수 있습니다.
:::

:::counterexample[기수가 아닌 서수에서 (1)이 실패하는 경우]
$X = \mathbb{N}$이고 $K = H(\mathbb{N})_{\prec \omega + 1}$이라 합시다. $K$는 유한 서수 전체에 $\omega$를 맨 뒤에 붙인 줄입니다. $K \times K$의 정준 순서에서 두 성분이 모두 유한 서수인 쌍을 다 센 뒤에 $(0, \omega), (1, \omega), (2, \omega), \dots$가 이어지고, 그 뒤에 다시 $(\omega, 0)$이 나옵니다. $(0, \omega)$와 $(\omega, 0)$은 둘 다 최소 원소가 아니면서 바로 앞 쌍이 없습니다. $K$에는 최소 원소가 아니면서 바로 앞 원소가 없는 원소가 $\omega$ 하나뿐이므로, 이 줄은 $K$와 순서동형이 아닙니다. 그래도 (2)에 의해 $|K \times K| = |K|$는 성립합니다.
:::

:::counterexample[유한집합]
$W$가 원소를 $2$개 가지면 $W \times W$는 원소를 $4$개 가지므로 $|W \times W| = |W|$가 아닙니다. 원소를 $n$개 갖는 집합에서 $n^2 = n$인 것은 $n = 0$이거나 $n = 1$일 때뿐입니다. (1)의 증명에서 무한하다는 가정은 $\kappa$가 극한 서수라는 데에 쓰였습니다.
:::

## 확인 질문

:::check[증명에서 $\kappa$가 기수라는 가정은 어디에 쓰였는가?]
$m + 1 \prec \kappa$에서 $|M| < |K|$를 얻는 데와, $\alpha \prec \kappa$에서 $|S_\alpha| < |K|$를 얻는 데에 쓰였습니다. 또 $\kappa$가 극한 서수라는 것도 무한 기수라는 가정에서 나왔습니다. $\omega + 1$처럼 앞에 자기와 크기가 같은 서수가 있으면 첫 부등식부터 성립하지 않습니다.
:::

:::check[(3)은 $X$를 정렬할 수 없을 때에도 왜 성립하는가?]
$X$ 전체의 제곱이 아니라 $X$의 서수 앞부분 $H(X)_{\prec \gamma}$의 제곱만 보기 때문입니다. $H(X)$는 어떤 집합 $X$에서도 정렬집합이므로 그 부분집합도 정렬할 수 있고, (2)는 그 부분집합에 쓰입니다.
:::
