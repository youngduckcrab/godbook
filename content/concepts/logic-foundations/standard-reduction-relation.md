---
title: 표준 축약
title_en: Standard Reduction Relation
aliases: [람다 항의 표준 축약, standard reduction, standard reduction of lambda terms]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 먼저 머리 축약으로 목표의 바깥 모양을 만들고, 그다음 성분마다 같은 일을 되풀이해 목표에 닿는 것을 표준 축약이라 한다. 이 관계를 귀납적으로 정하고, 앞에 머리 축약을 이어 붙여도 표준 축약이라는 것과 대입에 맞는다는 것을 보인다.
requires: [head-reduction-of-lambda-terms, beta-reduction, lambda-term, renaming-and-simultaneous-substitution, named-abstraction, free-variables-of-a-lambda-term, confluence-of-a-relation, closure-under-operations]
sources:
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/StandardReduction.lean:46, Standard; :68, Standard.lc_refl; :100, Standard.cbn_trans; :235, Standard.subst; :270, Standard.to_redex; :413, Standard.iff_seq"
    checked: original
    note: "출처는 변수, 적용, 추상화의 세 규칙에, 적용의 왼쪽이 머리 축약으로 추상화가 된 뒤 레덱스를 줄이는 넷째 규칙 rdx 를 더해 정한다. 이 항목은 넷째 규칙 대신 세 규칙마다 앞에 머리 축약을 붙여 정하므로 증명을 이 꼴에 맞추어 다시 썼다. (2), (3), (4), (5)가 차례로 출처의 lc_refl, cbn_trans, to_redex, subst 에 해당한다. 출처의 iff_seq 는 이 관계가, 줄이는 레덱스의 위치가 왼쪽으로 되돌아가지 않는 베타 축약의 열이 있다는 것과 같음을 보인다. 이 항목은 그 사실을 쓰지 않는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
변수 $v_n$, 원자 항, [[lambda-term|람다 항]]과 그 집합 $\Lambda$는 람다 항 항목의 것이고, $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $M[N/x]$는 [[named-abstraction|이름 있는 추상화]]의 것, $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것이다. $\twoheadrightarrow_\beta$는 [[beta-reduction|베타 축약]]의 것이고 $\to_{\mathrm h}$, $\twoheadrightarrow_{\mathrm h}$는 [[head-reduction-of-lambda-terms|머리 축약]]의 것이다. $L$, $M$, $N$, $P$, $A$, $B$와 프라임을 붙인 것은 항이다.

**표준 축약.** $\Lambda \times \Lambda$ 위의 다음 규칙 전체를 생각한다.
- $L \twoheadrightarrow_{\mathrm h} AB$일 때, 전제가 $(A, A')$, $(B, B')$이고 결론이 $(L, A'B')$인 규칙
- $L \twoheadrightarrow_{\mathrm h} \lambda A$일 때, 전제가 $(A, A')$이고 결론이 $(L, \lambda A')$인 규칙

$a$가 원자 항이고 $L \twoheadrightarrow_{\mathrm h} a$인 쌍 $(L, a)$ 전체의 집합의, 이 규칙들에 대한 [[closure-under-operations|닫힘]]을 $\triangleright_{\mathrm s}$로 쓴다. $L \triangleright_{\mathrm s} P$이면 $L$이 $P$로 **표준 축약된다**(standard reduction)고 한다.

다음이 성립한다.

1. (되읽기) $a$가 원자 항이면 $L \triangleright_{\mathrm s} a$인 것은 정확히 $L \twoheadrightarrow_{\mathrm h} a$일 때이다. $L \triangleright_{\mathrm s} A'B'$인 것은 정확히 $L \twoheadrightarrow_{\mathrm h} AB$이고 $A \triangleright_{\mathrm s} A'$, $B \triangleright_{\mathrm s} B'$인 $A$, $B$가 있을 때이다. $L \triangleright_{\mathrm s} \lambda A'$인 것은 정확히 $L \twoheadrightarrow_{\mathrm h} \lambda A$이고 $A \triangleright_{\mathrm s} A'$인 $A$가 있을 때이다.
2. (아무것도 바꾸지 않기) 모든 항 $M$에서 $M \triangleright_{\mathrm s} M$이다.
3. (앞에 머리 축약 잇기) $L \twoheadrightarrow_{\mathrm h} L'$이고 $L' \triangleright_{\mathrm s} N$이면 $L \triangleright_{\mathrm s} N$이다. 특히 $L \twoheadrightarrow_{\mathrm h} N$이면 $L \triangleright_{\mathrm s} N$이다.
4. (베타 축약) $L \triangleright_{\mathrm s} N$이면 $L \twoheadrightarrow_\beta N$이다.
5. (대입) $M \triangleright_{\mathrm s} M'$이고 $\sigma$, $\sigma'$이 모든 $m \in \operatorname{FV}(M)$에서 $\sigma(m) \triangleright_{\mathrm s} \sigma'(m)$인 대입이면
   $$\operatorname{sub}_\sigma(M) \triangleright_{\mathrm s} \operatorname{sub}_{\sigma'}(M')$$
   이다. 특히 $M \triangleright_{\mathrm s} M'$이고 $N \triangleright_{\mathrm s} N'$이면 $M[N] \triangleright_{\mathrm s} M'[N']$이고, 모든 변수 $x$에서 $M[N/x] \triangleright_{\mathrm s} M'[N'/x]$이며, 모든 이름 바꾸기 $\xi$에서 $\operatorname{ren}_\xi(M) \triangleright_{\mathrm s} \operatorname{ren}_\xi(M')$이다.
:::

:::english
Variables $v_n$, atomic terms, lambda terms and their set $\Lambda$ are as in "lambda term"; $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $M[N]$ are as in "renaming and simultaneous substitution"; $M[N/x]$ is as in "named abstraction"; $\operatorname{FV}$ is as in "free variables of a lambda term". $\twoheadrightarrow_\beta$ is as in "beta reduction", and $\to_{\mathrm h}$, $\twoheadrightarrow_{\mathrm h}$ are as in "head reduction". $L$, $M$, $N$, $P$, $A$, $B$, with or without primes, are terms.

**Standard reduction.** Consider all of the following rules on $\Lambda \times \Lambda$.
- For $L \twoheadrightarrow_{\mathrm h} AB$, the rule with premises $(A, A')$, $(B, B')$ and conclusion $(L, A'B')$.
- For $L \twoheadrightarrow_{\mathrm h} \lambda A$, the rule with premise $(A, A')$ and conclusion $(L, \lambda A')$.

The closure under these rules of the set of all pairs $(L, a)$ with $a$ an atomic term and $L \twoheadrightarrow_{\mathrm h} a$ is written $\triangleright_{\mathrm s}$. If $L \triangleright_{\mathrm s} P$, we say that $L$ goes to $P$ by a **standard reduction**.

The following hold.

1. (Reading back) If $a$ is an atomic term, then $L \triangleright_{\mathrm s} a$ exactly when $L \twoheadrightarrow_{\mathrm h} a$. $L \triangleright_{\mathrm s} A'B'$ exactly when there are $A$, $B$ with $L \twoheadrightarrow_{\mathrm h} AB$, $A \triangleright_{\mathrm s} A'$ and $B \triangleright_{\mathrm s} B'$. $L \triangleright_{\mathrm s} \lambda A'$ exactly when there is $A$ with $L \twoheadrightarrow_{\mathrm h} \lambda A$ and $A \triangleright_{\mathrm s} A'$.
2. (Changing nothing) $M \triangleright_{\mathrm s} M$ for every term $M$.
3. (Putting a head reduction in front) If $L \twoheadrightarrow_{\mathrm h} L'$ and $L' \triangleright_{\mathrm s} N$, then $L \triangleright_{\mathrm s} N$. In particular $L \twoheadrightarrow_{\mathrm h} N$ implies $L \triangleright_{\mathrm s} N$.
4. (Beta reduction) If $L \triangleright_{\mathrm s} N$, then $L \twoheadrightarrow_\beta N$.
5. (Substitution) If $M \triangleright_{\mathrm s} M'$ and $\sigma$, $\sigma'$ are substitutions with $\sigma(m) \triangleright_{\mathrm s} \sigma'(m)$ for every $m \in \operatorname{FV}(M)$, then
   $$\operatorname{sub}_\sigma(M) \triangleright_{\mathrm s} \operatorname{sub}_{\sigma'}(M').$$
   In particular, if $M \triangleright_{\mathrm s} M'$ and $N \triangleright_{\mathrm s} N'$, then $M[N] \triangleright_{\mathrm s} M'[N']$, and $M[N/x] \triangleright_{\mathrm s} M'[N'/x]$ for every variable $x$; and $\operatorname{ren}_\xi(M) \triangleright_{\mathrm s} \operatorname{ren}_\xi(M')$ for every renaming $\xi$.
:::

## 직관

여러 곳을 줄여야 할 때 바깥에서 안으로, 왼쪽에서 오른쪽으로 순서를 정해 놓고 줄이면 어떨까요? 표준 축약은 그런 순서를 목표의 모양을 따라가며 정합니다. 목표가 적용 $A'B'$이면 먼저 머리 축약만으로 적용 $AB$를 하나 만들고, 그 뒤로는 $A$를 $A'$으로, $B$를 $B'$으로 보내는 일만 따로 합니다. 목표가 $\lambda A'$이면 머리 축약으로 추상화를 만든 뒤 $\lambda$ 아래로 들어갑니다. 목표가 원자 항이면 머리 축약만으로 닿아야 합니다.

집을 고치는 일에 비기면, 골조를 먼저 세우고 방마다 들어가 안을 꾸미는 것과 같습니다. 방에 들어간 뒤에는 골조를 다시 건드리지 않습니다. 머리 축약이 골조를 세우는 일이고, 성분마다 되풀이되는 표준 축약이 방을 꾸미는 일입니다.

정의가 목표의 모양을 따라가므로 (1)로 되읽기 쉽습니다. $L \triangleright_{\mathrm s} P$라는 것을 알면 $P$의 모양만 보고 $L$의 머리 축약이 어디에 닿는지 말할 수 있습니다. (3)과 (5)는 이 순서를 지킨 축약 둘을 이을 때 쓰는 도구입니다. 골조를 세우는 일을 앞에 더하는 것은 언제나 괜찮고, 대입도 순서를 흩뜨리지 않습니다.

:::remark[(1)–(5)의 증명]
머리 축약의 진술을 "머리의 (3)", 베타 축약의 진술을 "베타의 (2)", 닫힘의 성질을 규칙에 대해 닫힌 가장 작은 부분집합의 번호로 인용한다. $\twoheadrightarrow_{\mathrm h}$와 $\twoheadrightarrow_\beta$는 [[confluence-of-a-relation|합류하는 관계]]의 (2)에 의해 반사적이고 추이적이다.

**(1)** 닫힘의 (5)에 의해 $\triangleright_{\mathrm s}$의 원소는 $L \twoheadrightarrow_{\mathrm h} a$인 $(L, a)$이거나 전제가 $\triangleright_{\mathrm s}$의 원소인 두 규칙의 결론이고, 그런 쌍은 모두 $\triangleright_{\mathrm s}$의 원소이다. 세 경우의 오른쪽 성분은 차례로 원자 항, 적용, 추상화이다. 람다 항의 (2)에 의해 이 셋은 겹치지 않고 성분이 하나로 정해지므로, 오른쪽 성분의 꼴이 어느 경우인지를 정한다.

**(2)** $M$에 대한 귀납법(람다 항의 (1))을 쓴다. $M \twoheadrightarrow_{\mathrm h} M$이므로, 원자 항이면 (1)의 첫째이고, $M = AB$나 $M = \lambda A$이면 귀납 가정 $A \triangleright_{\mathrm s} A$, $B \triangleright_{\mathrm s} B$와 (1)이다.

**(3)** (1)에 의해 $L' \triangleright_{\mathrm s} N$이면 $N$의 꼴에 따라 $L' \twoheadrightarrow_{\mathrm h} N$이거나, $L' \twoheadrightarrow_{\mathrm h} AB$이거나, $L' \twoheadrightarrow_{\mathrm h} \lambda A$이다. $L \twoheadrightarrow_{\mathrm h} L'$이므로 $L'$을 $L$로 바꾸어도 그러하고, 성분에 대한 조건은 그대로이다. 다시 (1)에 의해 $L \triangleright_{\mathrm s} N$이다. 특히는 $L' = N$으로 두고 (2)를 쓴 것이다.

**(4)** $L \twoheadrightarrow_\beta P$인 쌍 $(L, P)$ 전체의 집합을 $T$라 하고 닫힘의 (4)를 쓴다. 머리의 (1)에 의해 $\twoheadrightarrow_{\mathrm h}$는 $\twoheadrightarrow_\beta$에 포함되므로 $L \twoheadrightarrow_{\mathrm h} a$인 $(L, a)$는 $T$의 원소이다. $L \twoheadrightarrow_{\mathrm h} AB$이고 $A \twoheadrightarrow_\beta A'$, $B \twoheadrightarrow_\beta B'$이면 베타의 (2)에 의해 $L \twoheadrightarrow_\beta AB \twoheadrightarrow_\beta A'B'$이다. $L \twoheadrightarrow_{\mathrm h} \lambda A$이고 $A \twoheadrightarrow_\beta A'$이면 $L \twoheadrightarrow_\beta \lambda A \twoheadrightarrow_\beta \lambda A'$이다.

**(5)** 먼저 이름 바꾸기의 경우를 보인다. 모든 이름 바꾸기 $\xi$에서 $\operatorname{ren}_\xi(L) \triangleright_{\mathrm s} \operatorname{ren}_\xi(P)$인 쌍 $(L, P)$ 전체의 집합을 $T$라 하고 닫힘의 (4)를 쓴다. $L \twoheadrightarrow_{\mathrm h} a$이면 머리의 (3)에 의해 $\operatorname{ren}_\xi(L) \twoheadrightarrow_{\mathrm h} \operatorname{ren}_\xi(a)$이고 $\operatorname{ren}_\xi(a)$는 원자 항이다. $L \twoheadrightarrow_{\mathrm h} AB$이면 $\operatorname{ren}_\xi(L) \twoheadrightarrow_{\mathrm h} \operatorname{ren}_\xi(A)\operatorname{ren}_\xi(B)$이고, $(A, A')$, $(B, B')$이 $T$의 원소이면 (1)에 의해 $(L, A'B')$도 그렇다. $L \twoheadrightarrow_{\mathrm h} \lambda A$이면 $\operatorname{ren}_\xi(L) \twoheadrightarrow_{\mathrm h} \lambda(\operatorname{ren}_{\xi{\uparrow}}(A))$이고, $(A, A')$이 $T$의 원소이면 $\xi{\uparrow}$에 대한 가정과 (1)에 의해 $(L, \lambda A')$도 그렇다.

이제 (5)의 가정을 만족하는 모든 $\sigma$, $\sigma'$에서 결론이 성립하는 쌍 $(M, M')$ 전체의 집합을 $T$라 하고 다시 닫힘의 (4)를 쓴다. $M \twoheadrightarrow_{\mathrm h} P$이면 $M \twoheadrightarrow_\beta P$이므로 베타의 (6)에 의해 $\operatorname{FV}(P) \subseteq \operatorname{FV}(M)$이다. $\sigma$, $\sigma'$이 $M$에 대한 가정을 만족한다고 하자.

- $M \twoheadrightarrow_{\mathrm h} \mathsf{c}_n$이면 $\operatorname{sub}_\sigma(M) \twoheadrightarrow_{\mathrm h} \mathsf{c}_n = \operatorname{sub}_{\sigma'}(\mathsf{c}_n)$이므로 (1)에서 나온다. $M \twoheadrightarrow_{\mathrm h} v_n$이면 $n \in \operatorname{FV}(M)$이다. 머리의 (3)에 의해 $\operatorname{sub}_\sigma(M) \twoheadrightarrow_{\mathrm h} \sigma(n)$이고 $\sigma(n) \triangleright_{\mathrm s} \sigma'(n)$이므로 (3)에 의해 $\operatorname{sub}_\sigma(M) \triangleright_{\mathrm s} \sigma'(n) = \operatorname{sub}_{\sigma'}(v_n)$이다.
- $M \twoheadrightarrow_{\mathrm h} AB$이고 $(A, A')$, $(B, B')$이 $T$의 원소라 하자. $\operatorname{FV}(A)$와 $\operatorname{FV}(B)$는 $\operatorname{FV}(AB) \subseteq \operatorname{FV}(M)$에 포함되므로 $\operatorname{sub}_\sigma(A) \triangleright_{\mathrm s} \operatorname{sub}_{\sigma'}(A')$이고 $\operatorname{sub}_\sigma(B) \triangleright_{\mathrm s} \operatorname{sub}_{\sigma'}(B')$이다. $\operatorname{sub}_\sigma(M) \twoheadrightarrow_{\mathrm h} \operatorname{sub}_\sigma(A)\operatorname{sub}_\sigma(B)$이므로 (1)에 의해 $\operatorname{sub}_\sigma(M) \triangleright_{\mathrm s} \operatorname{sub}_{\sigma'}(A'B')$이다.
- $M \twoheadrightarrow_{\mathrm h} \lambda A$이고 $(A, A')$이 $T$의 원소라 하자. $\sigma{\uparrow}$, $\sigma'{\uparrow}$이 $A$에 대한 가정을 만족한다. 실제로 $0$에서는 $v_0 \triangleright_{\mathrm s} v_0$이다. $m + 1 \in \operatorname{FV}(A)$이면 $m \in \operatorname{FV}(\lambda A) \subseteq \operatorname{FV}(M)$이므로 $\sigma(m) \triangleright_{\mathrm s} \sigma'(m)$이고, 이름 바꾸기의 경우에 의해 $\operatorname{ren}_{\mathsf{s}}(\sigma(m)) \triangleright_{\mathrm s} \operatorname{ren}_{\mathsf{s}}(\sigma'(m))$이다. 따라서 $\operatorname{sub}_{\sigma{\uparrow}}(A) \triangleright_{\mathrm s} \operatorname{sub}_{\sigma'{\uparrow}}(A')$이고, $\operatorname{sub}_\sigma(M) \twoheadrightarrow_{\mathrm h} \lambda(\operatorname{sub}_{\sigma{\uparrow}}(A))$이므로 (1)에 의해 $\operatorname{sub}_\sigma(M) \triangleright_{\mathrm s} \operatorname{sub}_{\sigma'}(\lambda A')$이다.

$M[N]$과 $M'[N']$은 $\sigma = N \cdot v$, $\sigma' = N' \cdot v$인 경우이고, $M[N/x]$와 $M'[N'/x]$는 $x$에서 값이 $N$, $N'$이고 나머지 변수를 그대로 두는 대입의 경우이다. 값이 $v_m$인 곳에서는 (2)를 쓴다.
:::

## 예시와 반례

:::example[머리 축약 뒤에 안으로 들어가기]
$L = \mathsf{I}(\lambda(\mathsf{I}v_0))$은 $\mathsf{I} = \lambda v_0$으로 표준 축약됩니다. 목표가 추상화이므로 먼저 머리 축약으로 추상화를 만듭니다. $L \to_{\mathrm h} \lambda(\mathsf{I}v_0)$입니다. 이제 $\lambda$ 아래에서 $\mathsf{I}v_0 \triangleright_{\mathrm s} v_0$이면 되고, 이것은 $\mathsf{I}v_0 \to_{\mathrm h} v_0$에서 나옵니다.
:::

:::example[같은 목표로 가는 두 갈래의 유도]
$L = \mathsf{I}v_0(\mathsf{I}v_1)$은 $v_0v_1$로 표준 축약됩니다. $L \to_{\mathrm h} v_0(\mathsf{I}v_1)$로 간 뒤 (1)의 둘째를 $A = v_0$, $B = \mathsf{I}v_1$로 써도 되고, 한 걸음도 가지 않고 $A = \mathsf{I}v_0$, $B = \mathsf{I}v_1$로 써도 됩니다. (1)의 $A$, $B$는 하나로 정해지지 않을 수 있습니다.
:::

:::counterexample[표준 축약되지만 머리 축약되지 않는 쌍]
$v_0(\mathsf{I}v_0) \triangleright_{\mathrm s} v_0v_0$이지만, $v_0(\mathsf{I}v_0)$에서 나가는 머리 축약의 걸음은 없습니다. (3)의 "특히"를 거꾸로 읽을 수는 없습니다. 목표가 원자 항이면 (1)에 의해 두 관계가 같은 뜻이 됩니다.
:::

## 확인 질문

:::check[$L \twoheadrightarrow_{\mathrm h} L'$이고 $L \triangleright_{\mathrm s} N$이면 $L' \triangleright_{\mathrm s} N$인가?]
그렇지 않을 수 있습니다. $L = N = \mathsf{I}v_0$, $L' = v_0$이면 $L \triangleright_{\mathrm s} L$이지만, $v_0$에서 나가는 걸음이 없으므로 (4)에 의해 $v_0$은 $v_0$으로만 표준 축약됩니다.
:::

:::check[$\mathsf{K}v_0\boldsymbol{\Omega} \triangleright_{\mathrm s} v_0$인가?]
그렇습니다. 목표가 원자 항이므로 (1)에 의해 $\mathsf{K}v_0\boldsymbol{\Omega} \twoheadrightarrow_{\mathrm h} v_0$인지만 보면 되고, 머리 축약의 (6)이 두 걸음을 줍니다.
:::
