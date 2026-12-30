---
title: 공종 함수와 공종도
title_en: "Cofinal Functions and Cofinality"
aliases: [공종 함수, cofinal function, cofinal map]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "상이 공종인 함수로 공종도를 위에서 누른다. 정렬집합에서 오는 공종 함수를 엄격하게 순서를 지키는 자리로 줄이는 방법으로, 공종도가 기수라는 것, 공종 부분집합과 공종도가 같다는 것, 공종도보다 작은 집합의 상이 위로 유계라는 것을 증명한다."
requires: [cofinality, order-type-in-a-hartogs-set, initial-ordinals, finite-ordinals-and-omega, well-ordered-set, order-preserving-map, comparing-cardinalities, equal-cardinality, countably-infinite-set, cantor-bernstein-theorem, operations-on-countable-sets, injections-and-surjections-compared, countable-ordinals]
sources:
  - ref: afp-cofinality-delta-system
    loc: "cofinal_mono_map_cf, cf_le_domain_cofinal_fun, cf_ordertype_cofinal, cf_idemp, cf_le_cardinal, regular_is_Card, Cofinality.thy:374, 867, 900, 977, 993, 1008"
    checked: original
    note: "출처는 공종 함수가 정의역의 부분집합 위의 엄격하게 증가하는 함수를 거쳐 분해된다는 보조정리(cofinal_fun_factorization, 649)로 cf_le_domain_cofinal_fun 을 얻는다. (1)은 앞의 값보다 모두 큰 값이 나오는 자리의 집합 R 을 바로 잡아 증명한 것이다."
  - ref: stacks-project-sets
    loc: "Cofinality 절(태그 000E), sets.tex:188–190"
    checked: original
    note: "출처는 공종도가 언제나 기수이고, 공종도를 공종 부분집합의 크기의 최소로 정해도 된다고 증명 없이 적는다. (4)가 그 문장에 대응한다."
  - ref: mathlib4-set-theory
    loc: "cof_congr_of_strictMono, cof_eq_of_isCofinal, cof_eq_aleph0, SetTheory/Cardinal/Cofinality/Basic.lean:129, 133, 155; cof_ord_cof, iSup_lt_of_lt_cof, cof_eq_aleph0_of_isSuccLimit, SetTheory/Cardinal/Cofinality/Ordinal.lean:167, 264, 123"
    checked: original
    note: "차례로 (5), (3), (7)의 마지막 문장, (3)의 둘째 문장, (6)에 대응한다. 예시 '가산인 극한 서수'는 ω₁ 보다 작은 극한 서수의 공종도가 ℵ₀ 이라는 출처의 cof_eq_aleph0_of_isSuccLimit 와 같은 대상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
공종 부분집합과 공종도 $\operatorname{cf}_X(W)$, $\operatorname{cf}(\alpha)$는 [[cofinality|공종도]]의 것이고, $\operatorname{ot}_X$와 $H(X)_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]], $X$의 기수와 $\operatorname{card}_X(A)$는 [[initial-ordinals|초기 서수와 기수]], $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것이다. 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]], 엄격하게 순서를 지키는 함수는 [[order-preserving-map|순서를 지키는 함수와 순서동형]], 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이다.

$(W, \preceq)$를 정렬집합, $X$를 $|W| \le |X|$인 집합이라 하고 $\operatorname{cf}(W) = \operatorname{cf}_X(W)$로 쓴다. $I$가 집합일 때 함수 $f : I \to W$가 **공종 함수**(cofinal function)인 것은 정확히 상 $f(I)$가 $W$에서 공종일 때이다. 다음이 성립한다.

1. (정렬집합에서 오는 공종 함수) $(V, \preceq_V)$가 정렬집합이고 $f : V \to W$가 공종 함수라 하자.
   $$
   \begin{aligned}
   R = \{&v \in V : \\
   &u \prec_V v \text{인 모든 } u \text{에서} \\
   &f(u) \prec f(v)\}
   \end{aligned}
   $$
   라 하면 제한 $f|_R$는 엄격하게 순서를 지키고 $f(R)$는 $W$에서 공종이다. 따라서 $H(X)_{\prec \operatorname{cf}(W)}$에서 $V$로의 엄격하게 순서를 지키는 함수가 있고, $|V| \le |X|$이면 $\operatorname{cf}(W) \preceq \operatorname{ot}_X(V)$이다.
2. (크기로 누르기) $I$가 정렬할 수 있는 집합이고 공종 함수 $f : I \to W$가 있으면 $|H(X)_{\prec \operatorname{cf}(W)}| \le |I|$이다. 특히 $D$가 $W$의 공종 부분집합이면 $|H(X)_{\prec \operatorname{cf}(W)}| \le |D|$이다.
3. (공종 부분집합의 공종도) $D$가 $W$의 공종 부분집합이면 $\operatorname{cf}(D) = \operatorname{cf}(W)$이다. 따라서 $\operatorname{cf}(\operatorname{cf}(W)) = \operatorname{cf}(W)$이다.
4. (공종도는 기수) $\operatorname{cf}(W)$는 $X$의 기수이고, $W$의 공종 부분집합 $D$에 대한 $\operatorname{card}_X(D)$ 가운데 가장 작은 것이다. $W$가 공집합이 아니고 최대 원소를 갖지 않으면 $\operatorname{cf}(W)$는 무한 기수이다.
5. (엄격하게 순서를 지키는 공종 함수) $V$가 정렬집합이고 $f : V \to W$가 엄격하게 순서를 지키는 공종 함수이면 $|V| \le |X|$이고 $\operatorname{cf}(V) = \operatorname{cf}(W)$이다.
6. (작은 집합의 상) $I$가 정렬할 수 있는 집합이고 $|I| < |H(X)_{\prec \operatorname{cf}(W)}|$이면, 모든 함수 $f : I \to W$에 대하여 $f(I)$의 엄격한 상계가 $W$에 있고 $f(I)$의 상한이 $W$에 있다.
7. (공종도가 $\omega$인 경우) $W$가 공집합이 아니고 최대 원소를 갖지 않으면 다음 셋은 서로 같다.
   - (a) $\operatorname{cf}(W) = \omega$이다.
   - (b) $W$는 [[countably-infinite-set|가산]]인 공종 부분집합을 갖는다.
   - (c) $(\mathbb{N}, \le)$에서 $W$로의 엄격하게 순서를 지키는 공종 함수가 있다.

   특히 $W$가 가산이고 공집합이 아니며 최대 원소를 갖지 않으면 $\operatorname{cf}(W) = \omega$이다.
:::

:::english
Cofinal subsets, $\operatorname{cf}_X(W)$, $\operatorname{cf}(\alpha)$, $\operatorname{ot}_X$, $H(X)_{\prec \alpha}$, cardinals of $X$, $\operatorname{card}_X(A)$, $\omega$, well-orderability, strictly order-preserving maps and the notations for sizes are as in the earlier entries.

Let $(W, \preceq)$ be a well-ordered set and $X$ a set with $|W| \le |X|$, and write $\operatorname{cf}(W) = \operatorname{cf}_X(W)$. For a set $I$, a function $f : I \to W$ is a **cofinal function** if and only if its image $f(I)$ is cofinal in $W$. The following hold.

1. (Cofinal functions from well-ordered sets) Let $(V, \preceq_V)$ be a well-ordered set and $f : V \to W$ a cofinal function. Put
   $$
   \begin{aligned}
   R = \{&v \in V : \\
   &f(u) \prec f(v) \text{ for} \\
   &\text{all } u \prec_V v\}.
   \end{aligned}
   $$
   Then the restriction $f|_R$ is strictly order-preserving and $f(R)$ is cofinal in $W$. Hence there is a strictly order-preserving map from $H(X)_{\prec \operatorname{cf}(W)}$ to $V$, and if $|V| \le |X|$ then $\operatorname{cf}(W) \preceq \operatorname{ot}_X(V)$.
2. (Bound by size) If $I$ is a well-orderable set and there is a cofinal function $f : I \to W$, then $|H(X)_{\prec \operatorname{cf}(W)}| \le |I|$. In particular $|H(X)_{\prec \operatorname{cf}(W)}| \le |D|$ for every cofinal subset $D$ of $W$.
3. (Cofinality of a cofinal subset) If $D$ is a cofinal subset of $W$, then $\operatorname{cf}(D) = \operatorname{cf}(W)$. Hence $\operatorname{cf}(\operatorname{cf}(W)) = \operatorname{cf}(W)$.
4. (The cofinality is a cardinal) $\operatorname{cf}(W)$ is a cardinal of $X$, and it is the least of the cardinals $\operatorname{card}_X(D)$ for cofinal subsets $D$ of $W$. If $W$ is nonempty and has no greatest element, $\operatorname{cf}(W)$ is an infinite cardinal.
5. (Strictly order-preserving cofinal functions) If $V$ is a well-ordered set and $f : V \to W$ is a strictly order-preserving cofinal function, then $|V| \le |X|$ and $\operatorname{cf}(V) = \operatorname{cf}(W)$.
6. (Images of small sets) If $I$ is a well-orderable set with $|I| < |H(X)_{\prec \operatorname{cf}(W)}|$, then for every function $f : I \to W$ the image $f(I)$ has a strict upper bound in $W$ and a supremum in $W$.
7. (Cofinality $\omega$) If $W$ is nonempty and has no greatest element, the following three are equivalent.
   - (a) $\operatorname{cf}(W) = \omega$.
   - (b) $W$ has a countable cofinal subset.
   - (c) There is a strictly order-preserving cofinal function from $(\mathbb{N}, \le)$ to $W$.

   In particular, if $W$ is countable, nonempty and has no greatest element, then $\operatorname{cf}(W) = \omega$.
:::

## 직관

공종 부분집합은 줄 위의 칸들을 미리 골라 놓은 것이고, 공종 함수는 그 칸들을 어떤 차례로 밟는 일정표입니다. 일정표는 뒤로 물러나기도 하고 같은 칸을 여러 번 밟기도 합니다. (1)은 그런 일정표에서 "지금까지의 어느 때보다 높이 올라간 때"만 남기면 물러남이 없는 일정표가 되고, 그래도 끝까지 다가간다는 것입니다. 남긴 때는 원래 일정표의 일부이므로 더 길어지지 않습니다.

이 정리에서 고르는 일은 일어나지 않습니다. $w$보다 높이 오른 첫 때는 정렬집합 $V$의 최소 원소로 정해집니다.

(4)는 이 관찰의 결과입니다. 공종 부분집합 $D$의 원소를 더 짧은 줄로 다시 세울 수 있으면, 그 줄을 일정표로 삼아 (1)을 써서 더 짧은 공종 부분집합을 얻습니다. 가장 짧은 것은 더 줄일 수 없으므로 공종도는 기수입니다. 그래서 공종도는 가장 짧은 공종 부분집합의 모양이라고 해도 되고 가장 작은 공종 부분집합의 크기라고 해도 됩니다.

(6)은 같은 말을 뒤집은 것입니다. 걸음이 공종도보다 적으면 어떻게 걸어도 끝에 다가가지 못하고 어느 칸 아래에 머뭅니다.

## 증명

:::idea
$f$의 값이 앞의 어느 값보다도 커지는 자리만 남긴 집합 $R$을 씁니다. $w$ 이상인 값이 처음 나오는 자리는 언제나 $R$에 듭니다. 나머지는 (1)에 크기가 같은 집합의 짧은 정렬을 넣거나 결론을 뒤집은 것입니다.
:::

:::hint
$w \in W$마다 $w \preceq f(v)$인 가장 작은 $v \in V$를 생각하고, 그 앞의 $u$에서 $f(u)$가 $w$와 어떤 관계인지 보세요.
:::

:::proof
"공종 (n)"은 [[cofinality|공종도]], "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "기수 (n)"은 [[initial-ordinals|초기 서수와 기수]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]]의 번호이다. $\gamma = \operatorname{cf}(W)$, $G = H(X)_{\prec \gamma}$라 하자. 순서형 (3)에 의해 $\operatorname{ot}_X(G) = \gamma$이고 $|G| \le |X|$이다. 공종 (3)에 의해 $\operatorname{ot}_X(D_0) = \gamma$인 $W$의 공종 부분집합 $D_0$이 있고, 순서형 (1)에 의해 $G$와 $D_0$은 순서동형이다.

**1의 증명.** $u, v \in R$이고 $u \prec_V v$이면 $v \in R$이므로 $f(u) \prec f(v)$이다. 따라서 $f|_R$는 엄격하게 순서를 지킨다.

$w \in W$라 하자. $f(V)$가 공종이므로 $\{v \in V : w \preceq f(v)\}$는 공집합이 아니다. 그 최소 원소를 $v$라 하면, $u \prec_V v$인 모든 $u \in V$에서 $f(u) \prec w \preceq f(v)$이다. 따라서 $v \in R$이고 $w \preceq f(v)$이다. 곧 $f(R)$는 공종이다.

[[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (i)에 의해 $R$와 $f(R)$는 순서동형이다. $f(R)$가 공종이므로 $\gamma \preceq \operatorname{ot}_X(f(R))$이고, 순서형 (2)에 의해 $G$에서 $f(R)$로의 엄격하게 순서를 지키는 함수가 있다. 이것을 순서동형사상 $f(R) \to R$와 포함 $R \subseteq V$에 이으면 $G$에서 $V$로의 엄격하게 순서를 지키는 함수를 얻는다. $|V| \le |X|$이면 순서형 (2)에 의해 $\gamma = \operatorname{ot}_X(G) \preceq \operatorname{ot}_X(V)$이다.

**2의 증명.** $I$ 위의 정렬 순서를 하나 잡고 $V = I$로 (1)을 쓰면 $G$에서 $I$로의 엄격하게 순서를 지키는 함수가 있다. 정렬집합에서 엄격하게 순서를 지키는 함수는 단사이므로 $|G| \le |I|$이다. 둘째 문장은 $x \in D$에 $x$를 대응시키는 함수 $D \to W$에 첫 문장을 쓴 것이다. $D$는 정렬집합의 부분집합이므로 정렬할 수 있다.

**3의 증명.** $|D| \le |W| \le |X|$이므로 $\operatorname{cf}(D)$가 정해진다. $E$가 $D$에서 공종이면 공종 (2)에 의해 $E$는 $W$에서 공종이므로 $\operatorname{cf}(W) \preceq \operatorname{ot}_X(E)$이다. $E$를 순서형이 $\operatorname{cf}(D)$인 것으로 잡으면 $\operatorname{cf}(W) \preceq \operatorname{cf}(D)$이다.

거꾸로 $c \in D_0$에 $\{d \in D : c \preceq d\}$의 최소 원소를 대응시키는 함수를 $h : D_0 \to D$라 하자. $D$가 $W$에서 공종이므로 이 집합은 공집합이 아니다. $d \in D$이면 $d \preceq c$인 $c \in D_0$이 있고 $c \preceq h(c)$이므로 $d \preceq h(c)$이다. 곧 $h$는 $D$로의 공종 함수이다. $W$ 대신 $D$에 (1)을 쓰면 $\operatorname{cf}(D) \preceq \operatorname{ot}_X(D_0) = \operatorname{cf}(W)$이다.

$D = D_0$으로 두면 $\operatorname{cf}(D_0) = \gamma$이고, 공종 (4)에 의해 $\operatorname{cf}(D_0) = \operatorname{cf}(\gamma)$이다. 따라서 $\operatorname{cf}(\gamma) = \gamma$이다.

**4의 증명.** $\kappa = \operatorname{card}_X(G)$, $V = H(X)_{\prec \kappa}$라 하자. 기수 (1)과 (2)에 의해 $|V| = |G|$이고 $\kappa \preceq \gamma$이다. $|G| = |D_0|$이므로 $V$에서 $D_0$으로의 전단사가 있고, 이것을 $W$로의 함수로 보면 상이 $D_0$이므로 공종 함수이다. $|V| \le |X|$이므로 (1)에 의해 $\gamma \preceq \operatorname{ot}_X(V) = \kappa$이다. 따라서 $\kappa = \gamma$이고 기수 (2)에 의해 $\gamma$는 $X$의 기수이다.

$D$가 $W$의 공종 부분집합이면 (2)에 의해 $|G| \le |D|$이고, 기수 (3)의 (ii)에 의해 $\gamma = \operatorname{card}_X(G) \preceq \operatorname{card}_X(D)$이다. $|D_0| = |G|$이므로 $D = D_0$에서 등호가 성립한다. $W$가 공집합이 아니고 최대 원소를 갖지 않으면 공종 (6)의 (iii)에 의해 $\omega \preceq \gamma$이고, 유한 (3)의 (ii)에 의해 $G$는 무한집합이다.

**5의 증명.** $f$가 단사이므로 $|V| \le |W| \le |X|$이다. $V$와 $f(V)$는 순서동형이고 $f(V)$는 $W$의 공종 부분집합이다. 공종 (4)와 (3)에 의해 $\operatorname{cf}(V) = \operatorname{cf}(f(V)) = \operatorname{cf}(W)$이다.

**6의 증명.** $f$가 공종 함수이면 (2)에 의해 $|G| \le |I|$이고, $|I| < |G|$와 함께 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|I| = |G|$가 되어 $|I| < |G|$에 어긋난다. 따라서 $f(I)$는 공종이 아니고, 공종 (1)에 의해 $W$에 엄격한 상계를 갖는다. $f(I)$의 상계 전체의 집합이 공집합이 아니므로 그 최소 원소가 있고, 이것이 $f(I)$의 상한이다.

**7의 증명.** (a)이면 $\operatorname{ot}_X(D_0) = \omega = \operatorname{ot}_X(\mathbb{N}, \le)$이다. 순서형 (1)에 의해 $(\mathbb{N}, \le)$에서 $D_0$으로의 순서동형사상이 있고, 이것을 $W$로의 함수로 보면 (c)의 함수이다. (c)이면 그 함수의 상은 가산이고([[operations-on-countable-sets|가산집합의 연산]]의 (2)의 (i)) 공종이므로 (b)이다.

(b)를 가정하고 $D$를 가산인 공종 부분집합이라 하자. (2)와 [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (5)에 의해 $|G| \le |D| \le |\mathbb{N}|$이다. 공종 (6)의 (iii)에 의해 $|\mathbb{N}| \le |X|$이고 $\omega \preceq \gamma$이다. 순서형 (4)에 의해 $|\mathbb{N}| = |H(X)_{\prec \omega}|$이므로 $|G| \le |H(X)_{\prec \omega}|$이다. $\gamma$는 (4)에 의해 기수이므로 기수 (4)에 의해 $\gamma \preceq \omega$이다. 따라서 $\gamma = \omega$이다. 마지막 문장은 $D = W$로 둔 것이다.
:::

## 예시와 반례

:::example[뒤로 물러나는 일정표]
$W = V = (\mathbb{N}, \le)$이고 $f$를 $k \in \mathbb{N}$에 대하여 $f(2k - 1) = 2k$, $f(2k) = k$로 정합시다. 값을 차례로 적으면 $2, 1, 4, 2, 6, 3, 8, 4, \dots$입니다. $f$는 공종 함수이지만 순서를 지키지 않습니다. $f(2k - 1) = 2k$는 앞의 값들보다 크고, $f(2k) = k$는 바로 앞의 값 $2k$보다 작습니다. 따라서 $R$은 홀수 전체이고 $f(R)$은 짝수 전체로서 공종입니다.
:::

:::example[가산인 극한 서수]
$\alpha$가 가산 서수이고 극한 서수이면 $H(\mathbb{N})_{\prec \alpha}$는 가산이고 최대 원소가 없으므로 (7)에 의해 $\operatorname{cf}(\alpha) = \omega$입니다. (c)는 $\alpha$에 아래에서 다가가는 순증가하는 서수열 $\alpha_1 \prec \alpha_2 \prec \cdots$이 있다는 말입니다. 서수 하나에 그런 열이 있다는 것이고, 극한 서수마다 열을 하나씩 정해 주는 함수가 있다는 말은 아닙니다.
:::

:::counterexample[엄격하게 순서를 지킨다는 조건이 없으면]
(5)에서 "엄격하게 순서를 지키는"을 빼면 성립하지 않습니다. $W$를 원소 하나로 된 정렬집합이라 하고 $V = (\mathbb{N}, \le)$이라 하면 상수함수 $f : V \to W$는 공종 함수입니다. 그러나 $\operatorname{cf}(V) = \omega$이고 $\operatorname{cf}(W) = 1$입니다. (1)의 $\operatorname{cf}(W) \preceq \operatorname{ot}_X(V)$는 맞습니다. 이때 $R = \{1\}$입니다.
:::

## 확인 질문

:::check[$W$에 최대 원소가 있을 때 (6)은 무엇을 말하는가?]
공종도가 $1$이므로 $H(X)_{\prec 1}$은 원소가 하나이고, 가정을 만족하는 $I$는 공집합뿐입니다. $f(I) = \emptyset$이므로 $W$의 아무 원소나 엄격한 상계이고 상한은 $\min W$입니다.
:::

:::check[$W$가 비가산이고 $\operatorname{cf}(W) = \omega$일 수 있는가?]
있습니다. $H(\mathbb{N})$ 뒤에 $(\mathbb{N}, \le)$를 이어 붙인 정렬집합을 $W$라 합시다. 뒤에 붙인 $\mathbb{N}$의 사본은 가산인 공종 부분집합이고 $W$에는 최대 원소가 없으므로 (7)에 의해 $\operatorname{cf}(W) = \omega$입니다. $H(\mathbb{N})$은 비가산이고([[countable-ordinals|가산 서수]]의 (1)) 가산집합의 부분집합은 가산이므로([[operations-on-countable-sets|가산집합의 연산]]의 (1)), $H(\mathbb{N})$의 사본을 포함하는 $W$는 비가산입니다.
:::
