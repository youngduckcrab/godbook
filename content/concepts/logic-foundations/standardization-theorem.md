---
title: 표준화 정리
title_en: Standardization Theorem
aliases: [람다 계산의 표준화 정리, standardization theorem, standardization of beta reduction]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 베타 축약으로 갈 수 있는 항은 모두 표준 축약으로, 곧 먼저 머리 축약을 하고 그 뒤에 성분을 줄여서 갈 수 있다. 그래서 어떤 항이 추상화나 변수가 머리인 항과 베타 동치이면 머리 축약만으로 그런 꼴에 닿고, 머리 축약이 끝없이 이어지는 항은 베타 정규형을 갖지 않는다.
requires: [standard-reduction-relation, head-reduction-of-lambda-terms, beta-reduction, beta-normal-form, church-rosser-theorem, confluence-of-a-relation, lambda-term, mathematical-induction]
proof: full
sources:
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/StandardReduction.lean:283, Standard.abs_inv; :298, Standard.abs_subst; :308, Standard.trans_step; :330, Standard.trans_redex; :349, Standard.standardization; :355, Standard.iff_redex"
    checked: original
    note: "본문의 동치는 출처의 iff_redex 이고, (1)은 abs_inv 를 이 동치와 합친 것에 해당한다. 레덱스를 줄이는 걸음을 표준 축약 뒤에 잇는 것이 핵심인 점은 같다. 출처는 그것(trans_step)을 표준 축약의 유도에 대한 귀납법으로 보이고, 이 항목은 표준 축약의 정의가 달라서 가운데 항에 대한 귀납법으로 보인다. (4)는 이 정리에 처치–로서 정리를 더해 얻은 것이다."
  - ref: plfa
    loc: "BigStep 장, Beta reduction to a lambda implies big-step evaluation 절, src/plfa/part2/BigStep.lagda.md:383–408"
    checked: original
    note: "출처는 플롯킨의 글을 소개하며 표준화 정리와, 추상화로 베타 축약되는 항은 머리 축약으로도 어떤 추상화에 닿는다는 따름정리를 증명 없이 적는다. (1)에서 이 따름정리가 나온다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
원자 항과 [[lambda-term|람다 항]]은 람다 항 항목의 것이고, $\twoheadrightarrow_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\to_{\mathrm h}^n$, $\twoheadrightarrow_{\mathrm h}$는 [[head-reduction-of-lambda-terms|머리 축약]]의 것, $\triangleright_{\mathrm s}$는 [[standard-reduction-relation|표준 축약]]의 것이다. $M$, $N$, $P$, $Q$, $A$, $B$와 첨자를 붙인 것은 항이고 $k$, $n$은 수이다.

$M \twoheadrightarrow_\beta N$인 것은 정확히 $M \triangleright_{\mathrm s} N$일 때이다.

따라서 다음이 성립한다.

1. (추상화로 가기) $M \twoheadrightarrow_\beta \lambda N$인 것은 정확히 $M \twoheadrightarrow_{\mathrm h} \lambda A$이고 $A \twoheadrightarrow_\beta N$인 $A$가 있을 때이다.
2. (원자 항이 머리인 항으로 가기) $a$가 원자 항이면, $M \twoheadrightarrow_\beta aN_1 \cdots N_k$인 것은 정확히 $M \twoheadrightarrow_{\mathrm h} aA_1 \cdots A_k$이고 $1 \le i \le k$인 모든 $i$에서 $A_i \twoheadrightarrow_\beta N_i$인 $A_1, \dots, A_k$가 있을 때이다. 특히 $M \twoheadrightarrow_\beta a$인 것은 정확히 $M \twoheadrightarrow_{\mathrm h} a$일 때이다.
3. (적용으로 가기) $M \twoheadrightarrow_\beta N_1N_2$인 것은 정확히 $M \twoheadrightarrow_{\mathrm h} AB$이고 $A \twoheadrightarrow_\beta N_1$, $B \twoheadrightarrow_\beta N_2$인 $A$, $B$가 있을 때이다.
4. (머리 축약이 멈추는 항) 항 $M$에 대한 다음 세 조건은 서로 같다. 여기서 "멈춘 꼴"은 추상화이거나, 원자 항 $a$와 항 $N_1, \dots, N_k$($k \ge 0$)로 $aN_1 \cdots N_k$로 쓰이는 항을 뜻한다.
   - (i) $M =_\beta P$인 멈춘 꼴의 항 $P$가 있다.
   - (ii) $M \twoheadrightarrow_{\mathrm h} P$인 멈춘 꼴의 항 $P$가 있다.
   - (iii) $M \to_{\mathrm h}^n Q$인 $Q$가 없는 수 $n$이 있다.

   특히 모든 수 $n$에서 $M \to_{\mathrm h}^n Q$인 $Q$가 있으면, $M$은 어떤 추상화와도 베타 동치가 아니고 베타 정규형을 갖지 않는다.
:::

:::english
Atomic terms and lambda terms are as in "lambda term"; $\twoheadrightarrow_\beta$ and $=_\beta$ are as in "beta reduction"; beta normal forms are as in "beta normal form"; $\to_{\mathrm h}^n$ and $\twoheadrightarrow_{\mathrm h}$ are as in "head reduction"; $\triangleright_{\mathrm s}$ is as in "standard reduction". $M$, $N$, $P$, $Q$, $A$, $B$, with or without subscripts, are terms, and $k$, $n$ are numbers.

$M \twoheadrightarrow_\beta N$ exactly when $M \triangleright_{\mathrm s} N$.

Consequently the following hold.

1. (Reaching an abstraction) $M \twoheadrightarrow_\beta \lambda N$ exactly when there is $A$ with $M \twoheadrightarrow_{\mathrm h} \lambda A$ and $A \twoheadrightarrow_\beta N$.
2. (Reaching a term with an atomic head) If $a$ is an atomic term, then $M \twoheadrightarrow_\beta aN_1 \cdots N_k$ exactly when there are $A_1, \dots, A_k$ with $M \twoheadrightarrow_{\mathrm h} aA_1 \cdots A_k$ and $A_i \twoheadrightarrow_\beta N_i$ for every $i$ with $1 \le i \le k$. In particular $M \twoheadrightarrow_\beta a$ exactly when $M \twoheadrightarrow_{\mathrm h} a$.
3. (Reaching an application) $M \twoheadrightarrow_\beta N_1N_2$ exactly when there are $A$, $B$ with $M \twoheadrightarrow_{\mathrm h} AB$, $A \twoheadrightarrow_\beta N_1$ and $B \twoheadrightarrow_\beta N_2$.
4. (Terms whose head reduction stops) The following three conditions on a term $M$ are equivalent. Here a "stopped form" is an abstraction, or a term that can be written $aN_1 \cdots N_k$ with an atomic term $a$ and terms $N_1, \dots, N_k$ ($k \ge 0$).
   - (i) $M =_\beta P$ for some term $P$ in stopped form.
   - (ii) $M \twoheadrightarrow_{\mathrm h} P$ for some term $P$ in stopped form.
   - (iii) There is a number $n$ for which no $Q$ satisfies $M \to_{\mathrm h}^n Q$.

   In particular, if for every number $n$ there is $Q$ with $M \to_{\mathrm h}^n Q$, then $M$ is not beta equivalent to any abstraction and has no beta normal form.
:::

## 직관

처치–로서 정리는 갈라진 두 축약이 다시 만난다고 말합니다. 표준화 정리는 다른 물음에 답합니다. 아무 순서로나 줄여서 닿은 곳이라면, 정해진 순서로 줄여서도 닿을 수 있을까요? 표준 축약은 바깥 모양을 먼저 만들고 안으로 들어가는 순서였고, 답은 언제나 닿는다는 것입니다.

증명의 핵심은 안쪽을 먼저 줄인 뒤 바깥의 레덱스를 줄인 경우입니다. 안에서 한 일이 바깥의 레덱스를 줄일 준비였다면, 순서를 바꾸어 바깥부터 줄이고 안의 일을 나중으로 미룰 수 있습니다. 인수를 먼저 계산해서 넣은 것을, 인수를 넣은 다음 넣은 곳마다 계산하는 것으로 바꾸는 셈입니다. 걸음의 수는 늘어날 수 있습니다. 대입이 표준 축약에 맞는다는 것이 이 바꾸기를 뒷받침합니다.

쓸모는 (1)–(4)에 있습니다. 베타 축약은 갈래가 많아서 $M \twoheadrightarrow_\beta \lambda N$이라는 말만으로는 어떤 길로 갔는지 알 수 없습니다. 그런데 이 정리에 의하면 갈 길이 하나뿐인 머리 축약이 이미 추상화에 닿습니다. 거꾸로 머리 축약이 끝없이 이어진다는 것을 확인하면, 다른 어떤 순서로 줄여도 정규형에 닿지 못한다고 결론지을 수 있습니다. 모든 순서를 따질 필요 없이 길 하나만 보면 됩니다.

## 증명

:::idea
$L \triangleright_{\mathrm s} M$이고 $M \to_\beta N$이면 $L \triangleright_{\mathrm s} N$임을 보이면 됩니다. 어려운 것은 $M$ 자체가 레덱스이고 그것을 줄이는 경우 하나입니다.
:::

:::hint
$L \triangleright_{\mathrm s} (\lambda M)N$을 두 번 되읽어 보세요. $L$은 머리 축약으로 레덱스 $(\lambda A)B$에 닿습니다.
:::

:::hint
그 레덱스를 줄이는 것도 머리 축약의 걸음입니다. $A[B]$에서 $M[N]$으로 가는 것은 표준 축약이 대입에 맞는다는 것에서 나옵니다.
:::

:::hint
(4)에서는 $M$과 $P$가 함께 가는 항을 처치–로서 정리로 얻고, $P$에서 가는 항도 멈춘 꼴이라는 것을 씁니다.
:::

:::proof
표준 축약의 진술을 "표준의 (3)", 머리 축약의 진술을 "머리의 (4)", 베타 축약의 진술을 "베타의 (1)"처럼 인용한다.

**동치.** $M \triangleright_{\mathrm s} N$이면 표준의 (4)에 의해 $M \twoheadrightarrow_\beta N$이다. 역을 세 단계로 보인다.

① $L \triangleright_{\mathrm s} (\lambda M)N$이면 $L \triangleright_{\mathrm s} M[N]$이다. 표준의 (1)에 의해 $L \twoheadrightarrow_{\mathrm h} AB$이고 $A \triangleright_{\mathrm s} \lambda M$, $B \triangleright_{\mathrm s} N$인 $A$, $B$가 있고, 다시 표준의 (1)에 의해 $A \twoheadrightarrow_{\mathrm h} \lambda A'$이고 $A' \triangleright_{\mathrm s} M$인 $A'$이 있다. 머리의 (3)과 (1)에 의해
$$
\begin{aligned}
L &\twoheadrightarrow_{\mathrm h} AB \twoheadrightarrow_{\mathrm h} (\lambda A')B \\
&\to_{\mathrm h} A'[B]
\end{aligned}
$$
이고, 표준의 (5)에 의해 $A'[B] \triangleright_{\mathrm s} M[N]$이다. 표준의 (3)에 의해 $L \triangleright_{\mathrm s} M[N]$이다.

② $L \triangleright_{\mathrm s} M$이고 $M \to_\beta N$이면 $L \triangleright_{\mathrm s} N$이다. 이 주장이 모든 항 $L$, $N$에서 성립한다는 것을 $M$에 대한 귀납법(람다 항의 (1))으로 보인다. 걸음의 꼴은 베타의 (1)이 준다.

- $M$이 원자 항이면 나가는 걸음이 없다.
- $M = \lambda M_1$이면 $N = \lambda N_1$, $M_1 \to_\beta N_1$이다. 표준의 (1)에 의해 $L \twoheadrightarrow_{\mathrm h} \lambda A$이고 $A \triangleright_{\mathrm s} M_1$인 $A$가 있다. $M_1$에 대한 귀납 가정에 의해 $A \triangleright_{\mathrm s} N_1$이고, 표준의 (1)에 의해 $L \triangleright_{\mathrm s} \lambda N_1$이다.
- $M = M_1M_2$이면 표준의 (1)에 의해 $L \twoheadrightarrow_{\mathrm h} AB$이고 $A \triangleright_{\mathrm s} M_1$, $B \triangleright_{\mathrm s} M_2$인 $A$, $B$가 있다. $N = N_1M_2$이고 $M_1 \to_\beta N_1$이면 귀납 가정에 의해 $A \triangleright_{\mathrm s} N_1$이므로 $L \triangleright_{\mathrm s} N_1M_2$이다. $N = M_1N_2$이고 $M_2 \to_\beta N_2$이면 귀납 가정에 의해 $B \triangleright_{\mathrm s} N_2$이므로 $L \triangleright_{\mathrm s} M_1N_2$이다. $M_1 = \lambda M_3$이고 $N = M_3[M_2]$이면 ①이다.

③ $M \to_\beta^n N$이면 $M \triangleright_{\mathrm s} N$이라는 것을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 $N = M$이고 표준의 (2)이다. $M \to_\beta^n N' \to_\beta N$이면 귀납 가정에 의해 $M \triangleright_{\mathrm s} N'$이고 ②에 의해 $M \triangleright_{\mathrm s} N$이다.

**(1), (3)** 방금 보인 동치를 표준의 (1)에 나오는 $\triangleright_{\mathrm s}$마다 쓴 것이다.

**(2)** 오른쪽이 성립하면 머리의 (1)과 베타의 (3)에 의해 $M \twoheadrightarrow_\beta aA_1 \cdots A_k \twoheadrightarrow_\beta aN_1 \cdots N_k$이다. 역을 $k$에 대한 귀납법으로 모든 $M$에 대하여 보인다. $k = 0$이면 $M \triangleright_{\mathrm s} a$이므로 표준의 (1)에 의해 $M \twoheadrightarrow_{\mathrm h} a$이다. $M \twoheadrightarrow_\beta (aN_1 \cdots N_k)N_{k+1}$이면 (3)에 의해 $M \twoheadrightarrow_{\mathrm h} AB$이고 $A \twoheadrightarrow_\beta aN_1 \cdots N_k$, $B \twoheadrightarrow_\beta N_{k+1}$인 $A$, $B$가 있다. 귀납 가정에 의해 $A \twoheadrightarrow_{\mathrm h} aA_1 \cdots A_k$이고 $A_i \twoheadrightarrow_\beta N_i$인 $A_1, \dots, A_k$가 있다. 머리의 (3)에 의해 $M \twoheadrightarrow_{\mathrm h} AB \twoheadrightarrow_{\mathrm h} aA_1 \cdots A_kB$이므로 $A_{k+1} = B$로 두면 된다.

**(4)** 머리의 (2)에 의해 멈춘 꼴의 항은 정확히 $\to_{\mathrm h}$에 대한 정규형이다. 그래서 (ii)는 $M$이 $\to_{\mathrm h}$에 대한 정규형을 갖는다는 것이고, 머리의 (4)의 (iii)에 의해 (iii)과 같다. (ii)이면 머리의 (1)에 의해 $M \twoheadrightarrow_\beta P$이므로 (i)이다.

(i)이라 하자. [[church-rosser-theorem|처치–로서 정리]]의 (1)에 의해 $M \twoheadrightarrow_\beta Q$이고 $P \twoheadrightarrow_\beta Q$인 $Q$가 있다. $P$가 추상화이면 베타의 (3)에 의해 $Q$도 추상화이므로, 이 정리의 (1)에 의해 $M \twoheadrightarrow_{\mathrm h} \lambda A$인 $A$가 있다. $P = aN_1 \cdots N_k$이면 베타의 (3)에 의해 $Q = aN_1' \cdots N_k'$의 꼴이고, 이 정리의 (2)에 의해 $M \twoheadrightarrow_{\mathrm h} aA_1 \cdots A_k$인 $A_1, \dots, A_k$가 있다. 어느 쪽이든 (ii)이다.

마지막 문장의 가정은 (iii)이 성립하지 않는다는 것이므로 (i)도 성립하지 않는다. 추상화는 멈춘 꼴이므로 $M$과 베타 동치인 추상화는 없다. 베타 정규형은 베타 정규형 항목의 (2)에 의해 $\lambda^m(aN_1 \cdots N_k)$의 꼴이고, $m = 0$이든 $m \ge 1$이든 멈춘 꼴이다. $M$이 베타 정규형 $P$를 가지면 $M =_\beta P$이므로 (i)에 어긋난다. [[confluence-of-a-relation|합류하는 관계]]의 (3)이 $M \twoheadrightarrow_\beta P$에서 $M =_\beta P$를 준다.
:::

## 예시와 반례

:::example[안쪽부터 줄인 것을 표준 축약으로 바꾸기]
$\mathsf{D} = \lambda(v_0v_0)$이라 합시다. 안쪽을 먼저 줄이면 $\mathsf{D}(\mathsf{I}\mathsf{I}) \to_\beta \mathsf{D}\mathsf{I} \to_\beta \mathsf{I}\mathsf{I}$로 두 걸음에 $\mathsf{I}\mathsf{I}$에 닿습니다. 표준 축약은 바깥의 레덱스를 먼저 줄입니다. $\mathsf{D}(\mathsf{I}\mathsf{I}) \to_{\mathrm h} (\mathsf{I}\mathsf{I})(\mathsf{I}\mathsf{I})$이고, 그 뒤에 두 성분 $\mathsf{I}\mathsf{I}$를 각각 $\mathsf{I}$로 줄입니다. 인수가 복사된 뒤에 줄이므로 모두 세 걸음입니다.
:::

:::example[머리 축약만 보고 정규형이 없음을 알기]
항 $N_1, \dots, N_k$가 무엇이든 $\boldsymbol{\Omega}N_1 \cdots N_k$는 베타 정규형을 갖지 않습니다. 머리 축약의 (6)과 (3)에 의해 이 항은 머리 축약 한 걸음에 자기 자신으로 가므로, 모든 $n$에서 길이 $n$인 머리 축약의 열이 있기 때문입니다. 인수들 안에서 무엇을 줄일 수 있는지는 볼 필요가 없습니다.
:::

:::counterexample[(1)에서 머리 축약이 목표 자체에 닿지 못하는 항]
$M = \lambda(\mathsf{I}v_0)$은 $\lambda v_0$으로 베타 축약되지만 머리 축약으로는 $\lambda v_0$에 닿지 못합니다. $M$이 이미 추상화여서 걸음이 나가지 않기 때문입니다. (1)이 주는 것은 $\lambda A$ 꼴의 어떤 항이고, 여기서는 $A = \mathsf{I}v_0$입니다.
:::

:::counterexample[머리 축약이 멈추지만 정규형이 없는 항]
$\lambda\boldsymbol{\Omega}$는 추상화이므로 머리 축약의 걸음이 나가지 않습니다. 그런데 $\boldsymbol{\Omega}$가 베타 정규형을 갖지 않으므로 베타 정규형 항목의 (4)에 의해 $\lambda\boldsymbol{\Omega}$도 갖지 않습니다. (4)의 마지막 문장의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathsf{K}\boldsymbol{\Omega}$와 $\boldsymbol{\Omega}$는 베타 동치인가?]
아닙니다. $\mathsf{K} = \lambda\lambda v_1$이므로 $\mathsf{K}\boldsymbol{\Omega}$는 한 걸음에 추상화로 갑니다. $\boldsymbol{\Omega}$는 모든 $n$에서 길이 $n$인 머리 축약의 열을 가지므로 (4)에 의해 어떤 추상화와도 베타 동치가 아닙니다. 둘 다 베타 정규형을 갖지 않지만 이렇게 구별됩니다.
:::

:::check[$M = \mathsf{I}v_0v_1(\mathsf{I}v_2)$는 $v_0v_1v_2$로 베타 축약된다. (2)의 $A_1$, $A_2$는 무엇인가?]
$M \to_{\mathrm h} v_0v_1(\mathsf{I}v_2)$이고 여기서 머리 축약이 멈추므로 $A_1 = v_1$, $A_2 = \mathsf{I}v_2$입니다. $A_1 \twoheadrightarrow_\beta v_1$은 걸음이 $0$개이고 $A_2 \twoheadrightarrow_\beta v_2$는 한 걸음입니다.
:::
