---
title: 주어 축약
title_en: Subject Reduction
aliases: [주어 축약 정리, 유형 보존, 유형 보존 정리, subject reduction, type preservation, preservation theorem]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 유형을 갖는 람다 항을 베타 축약하거나 에타 축약하면 결과도 같은 맥락에서 같은 유형을 갖는다. 거꾸로 축약의 결과가 유형을 가져도 처음 항은 유형을 갖지 않을 수 있다. 유형을 갖는 항과 베타 동치인 정규형도 그 유형을 갖는다.
requires: [simply-typed-lambda-terms, generation-and-substitution-for-typing, unique-readability-of-propositional-formulas, lambda-term, beta-reduction, eta-reduction, church-rosser-theorem, named-abstraction, beta-normal-form, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "6.6절 Reductions in the simply-typed lambda calculus, Theorem 6.1 (Subject Reduction), p.62–63"
    checked: original
    note: "출처는 쌍과 단위 유형이 있는 계산에서 βη 축약에 대해 진술한다. 이 항목은 유형이 없는 항에 유형을 붙이는 방식이고 쌍이 없다. 직관의 정수를 내는 프로그램 비유는 출처의 정리 앞 설명과 같은 발상이다."
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Stlc/Safety.lean:51"
    checked: original
    note: "preservation 이 (1)의 첫 문장이다."
  - ref: open-logic-project-text
    loc: "Type Preservation 절, Proposition 과 그 증명, content/proof-theory/propositions-as-types/type-preservation.tex:24–96"
    checked: original
    note: "출처는 자연연역의 증명 항에 대해 진술하고, 유도 안의 부분 유도를 바꾸어 증명한다. 이 항목은 항에 대한 귀납법과 되읽기로 증명한다."
  - ref: plfa
    loc: "Properties 장, Preservation 절, src/plfa/part2/Properties.lagda.md:770–846; Exercise subject_expansion, 1308–1321"
    checked: original
    note: "preserve 는 빈 맥락에서 유형을 갖는 항의 한 걸음에 대한 것으로, 대입 보조정리를 써서 유형 판단에 대한 귀납으로 증명한다. 출처의 축약은 인수가 값일 때만 베타 걸음을 하고 추상화 안으로 들어가지 않는다. Exercise subject_expansion 은 축약한 뒤의 유형을 앞의 항이 갖지 않는 예를 찾으라는 것으로 (4)와 같은 물음이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
유형, 맥락 $\Gamma$, 상수의 유형 배정 $\mathcal{T}$, $\Gamma \vdash_{\mathcal{T}} M : A$, "유형을 갖는다"는 [[simply-typed-lambda-terms|단순 유형]]의 것이고, $M$, $M'$, $N$은 [[lambda-term|람다 항]]이다. $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$, $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 것, $\to_{\beta\eta}$, $\twoheadrightarrow_{\beta\eta}$는 [[eta-reduction|에타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\mathsf{I}$, $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 것이다.

1. (주어 축약) $\Gamma \vdash_{\mathcal{T}} M : A$이고 $M \to_\beta M'$이면 $\Gamma \vdash_{\mathcal{T}} M' : A$이다. 따라서 $\Gamma \vdash_{\mathcal{T}} M : A$이고 $M \twoheadrightarrow_\beta M'$이면 $\Gamma \vdash_{\mathcal{T}} M' : A$이다.
2. (에타) $\Gamma \vdash_{\mathcal{T}} M : A$이고 $M \twoheadrightarrow_{\beta\eta} M'$이면 $\Gamma \vdash_{\mathcal{T}} M' : A$이다.
3. (정규형의 유형) $\Gamma \vdash_{\mathcal{T}} M : A$이고 $M =_\beta N$이며 $N$이 베타 정규형이면 $\Gamma \vdash_{\mathcal{T}} N : A$이다.
4. (거꾸로는 성립하지 않는다) $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \twoheadrightarrow_\beta \mathsf{I}$이고 $\varepsilon \vdash_{\mathcal{T}} \mathsf{I} : A \to A$이지만, $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 유형을 갖지 않는다.
:::

:::english
Types, contexts $\Gamma$, assignments $\mathcal{T}$ of types to constants, $\Gamma \vdash_{\mathcal{T}} M : A$ and "typable" are as in "simple types", and $M$, $M'$, $N$ are lambda terms. $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$ and $\boldsymbol{\Omega}$ are as in "beta reduction"; $\to_{\beta\eta}$ and $\twoheadrightarrow_{\beta\eta}$ are as in "eta reduction"; beta normal forms are as in "beta normal form"; $\mathsf{I}$ and $\mathsf{K}$ are as in "named abstraction".

1. (Subject reduction) If $\Gamma \vdash_{\mathcal{T}} M : A$ and $M \to_\beta M'$, then $\Gamma \vdash_{\mathcal{T}} M' : A$. Hence if $\Gamma \vdash_{\mathcal{T}} M : A$ and $M \twoheadrightarrow_\beta M'$, then $\Gamma \vdash_{\mathcal{T}} M' : A$.
2. (Eta) If $\Gamma \vdash_{\mathcal{T}} M : A$ and $M \twoheadrightarrow_{\beta\eta} M'$, then $\Gamma \vdash_{\mathcal{T}} M' : A$.
3. (Types of normal forms) If $\Gamma \vdash_{\mathcal{T}} M : A$, $M =_\beta N$ and $N$ is a beta normal form, then $\Gamma \vdash_{\mathcal{T}} N : A$.
4. (The converse fails) $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \twoheadrightarrow_\beta \mathsf{I}$ and $\varepsilon \vdash_{\mathcal{T}} \mathsf{I} : A \to A$, but $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$ is not typable.
:::

## 직관

$\Gamma \vdash_{\mathcal{T}} M : A$를 문장으로 읽으면 $M$이 주어이고 "유형 $A$를 갖는다"가 서술어입니다. 주어 축약이라는 이름은 주어를 줄여도 문장이 여전히 참이라는 뜻입니다.

프로그램으로 말하면, 정수를 낸다고 표시된 프로그램은 실행의 어느 단계에서 멈추어 보아도 정수를 내는 프로그램입니다. 실행 전에 한 번 유형을 확인하면 실행 도중에 다시 확인할 필요가 없습니다.

증명의 핵심은 레덱스 하나입니다. $(\lambda L)N$이 유형 $A$를 가지면, $L$은 $0$번 변수가 어떤 유형 $B$일 때 유형 $A$이고 $N$은 유형 $B$입니다. 그러면 $L$의 $0$번 자리에 $N$을 넣은 것도 유형 $A$입니다. 이것은 앞 항목의 대입 그대로입니다.

반대 방향은 보장되지 않습니다. 축약하면서 인수를 버리면 그 인수에 있던 문제도 함께 사라지기 때문입니다. $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$에서 유형을 가질 수 없는 $\boldsymbol{\Omega}$가 버려지고 나면 남는 $\mathsf{I}$에는 아무 문제가 없습니다.

## 증명

:::idea
항에 대한 귀납법으로 걸음의 꼴을 하나씩 봅니다. 성분 안의 걸음은 귀납 가정이, 레덱스를 바꾸는 걸음은 대입이 처리합니다.
:::

:::hint
$(\lambda L)N$의 유형을 되읽으면 $\lambda L$의 유형 $B \to A$가 나오고, 그것을 한 번 더 되읽습니다.
:::

:::hint
(2)에서 $\lambda(\operatorname{ren}_{\mathsf{s}}(P)v_0)$의 유형을 되읽어 $\operatorname{ren}_{\mathsf{s}}(P)$의 유형을 구하고, 밀기를 되돌립니다.
:::

:::proof
[[generation-and-substitution-for-typing|유형의 되읽기와 대입]]의 진술을 "되읽기의 (1)"처럼, 베타 축약의 진술을 "베타의 (1)"처럼 인용한다. 아래첨자 $\mathcal{T}$를 생략하고 $\vdash$로 쓴다.

**(1)** 첫 문장을 $M$에 대한 귀납법(람다 항의 (1))으로 모든 $\Gamma$, $A$, $M'$에서 보인다. 걸음의 꼴은 베타의 (1)이다. 원자 항에서 나가는 걸음은 없다.

$M = \lambda L$이면 $M' = \lambda L'$이고 $L \to_\beta L'$이다. 되읽기의 (1)의 (iii)에 의해 $A = (B \to C)$이고 $B \cdot \Gamma \vdash L : C$이다. 귀납 가정에 의해 $B \cdot \Gamma \vdash L' : C$이므로 $\Gamma \vdash \lambda L' : A$이다.

$M = PQ$이면 되읽기의 (1)의 (iv)에 의해 $\Gamma \vdash P : B \to A$이고 $\Gamma \vdash Q : B$인 $B$가 있다. $M' = P'Q$이고 $P \to_\beta P'$이면 귀납 가정에 의해 $\Gamma \vdash P' : B \to A$이므로 $\Gamma \vdash P'Q : A$이다. $M' = PQ'$이고 $Q \to_\beta Q'$이면 귀납 가정에 의해 $\Gamma \vdash Q' : B$이므로 $\Gamma \vdash PQ' : A$이다. 남은 경우는 $P = \lambda L$이고 $M' = L[Q]$일 때이다. $\Gamma \vdash \lambda L : B \to A$를 되읽으면 $B' \cdot \Gamma \vdash L : C$이고 $(B' \to C) = (B \to A)$인 $B'$, $C$가 있고, [[unique-readability-of-propositional-formulas|논리식의 유일한 읽기]]의 (5)에 의해 $B' = B$, $C = A$이다. 되읽기의 (3)에 의해 $\Gamma \vdash L[Q] : A$이다.

둘째 문장은 걸음의 수에 대한 [[mathematical-induction|귀납법]]이다.

**(2)** (1)에 의해, $\Gamma \vdash M : A$이고 $M \to_\eta M'$이면 $\Gamma \vdash M' : A$라는 것만 보이면 된다. 그러면 걸음의 수에 대한 귀납법으로 끝난다. $M$에 대한 귀납법으로 모든 $\Gamma$, $A$, $M'$에서 보인다. 걸음의 꼴은 에타 축약의 (1)이다. 원자 항에서 나가는 걸음은 없고, 성분 안의 걸음은 (1)의 증명과 같은 되읽기와 귀납 가정으로 처리된다. 곧 $\lambda L \to_\eta \lambda L'$에서는 $B \cdot \Gamma \vdash L : C$에서 $B \cdot \Gamma \vdash L' : C$를 얻고, $PQ \to_\eta P'Q$와 $PQ \to_\eta PQ'$에서는 $\Gamma \vdash P' : B \to A$와 $\Gamma \vdash Q' : B$를 얻는다.

남은 것은 $M = \lambda(\operatorname{ren}_{\mathsf{s}}(M')v_0)$일 때이다. 되읽기의 (1)의 (iii)에 의해 $A = (B \to C)$이고 $B \cdot \Gamma \vdash \operatorname{ren}_{\mathsf{s}}(M')v_0 : C$이다. 되읽기의 (1)의 (iv)와 (i)에 의해 $B \cdot \Gamma \vdash \operatorname{ren}_{\mathsf{s}}(M') : D \to C$이고 $D = (B \cdot \Gamma)_0 = B$이다. 되읽기의 (2)의 (iii)에 의해 $\Gamma \vdash M' : B \to C$이다.

**(3)** [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $M \twoheadrightarrow_\beta N$이므로 (1)을 쓴다.

**(4)** 베타의 (10)에 의해 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \twoheadrightarrow_\beta \mathsf{I}$이다. $\mathsf{I}$의 유형은 단순 유형의 (5)와 (3)이다. 되읽기의 (5)에 의해 $\boldsymbol{\Omega}$는 유형을 갖지 않으므로, 되읽기의 (1)의 마지막 문장에 의해 $(\mathsf{K}\mathsf{I})\boldsymbol{\Omega}$도 유형을 갖지 않는다.
:::

## 예시와 반례

:::example[축약하며 유형 따라가기]
맥락 $\Gamma = \langle p_1 \rangle$에서 $M = (\lambda\lambda(v_1v_0))\,\mathsf{I}\,v_0$을 봅시다. $\lambda\lambda(v_1v_0)$은 유형 $(p_1 \to p_1) \to p_1 \to p_1$을 가지므로 $\Gamma \vdash M : p_1$입니다. $M \to_\beta (\lambda(\mathsf{I}v_0))v_0 \to_\beta \mathsf{I}v_0 \to_\beta v_0$이고, (1)이 말하는 대로 네 항이 모두 $\Gamma$에서 유형 $p_1$을 갖습니다.
:::

:::counterexample[유형을 갖는 두 항 사이에서도 유형이 늘 수 있다]
$M = \lambda\lambda(\mathsf{K}v_0(v_1v_0))$은 $M \twoheadrightarrow_\beta \lambda\lambda v_0$입니다. $\varepsilon \vdash \lambda\lambda v_0 : p_1 \to p_2 \to p_2$이지만 $M$은 이 유형을 갖지 않습니다. 되읽으면 $v_1v_0$이 유형을 가져야 해서 $v_1$의 유형이 화살표 유형이어야 하는데, $p_1$은 화살표 유형이 아니기 때문입니다. $M$도 $(p_1 \to p_2) \to p_1 \to p_1$ 같은 유형은 갖습니다. 축약하면 유형은 줄지 않고 늘 수는 있습니다.
:::

:::counterexample[유형을 갖는 항과 베타 동치라고 유형을 갖는 것은 아니다]
$\mathsf{I}$와 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega}$는 베타 동치이고 앞의 것만 유형을 갖습니다. (3)에서 $N$이 베타 정규형이라는 조건을 빼면 거짓이 됩니다.
:::

## 확인 질문

:::check[$\Gamma \vdash_{\mathcal{T}} M : A$이고 $M \twoheadrightarrow_\beta v_n$이면 $A$는 무엇인가?]
$\Gamma_n$입니다. (1)에 의해 $\Gamma \vdash_{\mathcal{T}} v_n : A$이고, 변수의 유형을 되읽으면 $n < \operatorname{len}(\Gamma)$이고 $A = \Gamma_n$입니다.
:::

:::check[$(\lambda(v_0v_0))\mathsf{I}$는 유형을 갖는가? 이것을 한 걸음 축약한 항은 어떤가?]
$\lambda(v_0v_0)$이 유형을 갖지 않으므로 이 항도 유형을 갖지 않습니다. 한 걸음 축약한 $\mathsf{I}\mathsf{I}$는 유형 $p_1 \to p_1$을 갖습니다. 인수를 버리지 않고 복사할 때도 유형이 새로 생길 수 있습니다.
:::
