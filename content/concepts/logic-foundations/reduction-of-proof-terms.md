---
title: 증명 항의 축약
title_en: Reduction of Proof Terms
aliases: [델타 축약, 증명의 단순화, 돌아가는 증명, 도입 뒤의 제거, proof simplification, detour reduction, subject reduction for proof terms]
kind: theorem
field: logic-foundations
msc: ["03B40", "03F05"]
level: undergrad
summary: "연결사를 넣자마자 빼는 규칙 쌍은 증명의 돌아가는 길이다. 그런 길을 없애는 증명 항의 델타 축약을 정하고, 베타 축약과 섞어 써도 유형, 곧 결론이 지켜지며 쓰는 가정이 늘지 않는다는 것을 증명한다. 증명 항은 베타 축약만으로 강정규화하고, 델타 축약만으로도 끝난다."
requires: [curry-howard-correspondence, simply-typed-lambda-terms, generation-and-substitution-for-typing, subject-reduction, strong-normalization-of-simple-types, strongly-normalizing-term, beta-reduction, beta-normal-form, confluence-of-a-relation, closure-under-operations, lambda-term, free-variables-of-a-lambda-term, propositional-formula, unique-readability-of-propositional-formulas, subformula-and-occurring-variables, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "6.6절 Reductions in the simply-typed lambda calculus, p.62–63(Theorem 6.1); 6.8절 Reduction as proof simplification, p.64–65"
    checked: original
    note: "출처는 짝의 두 축약과 베타 축약을 증명의 단순화로 읽고, 에타 꼴의 축약도 함께 다룬다. 묶은 변수가 여러 번 쓰이면 베타 축약 뒤의 증명이 더 길어질 수 있다고 적는다. Theorem 6.1 은 짝이 있는 계산의 주어 축약이고, 베타 축약의 경우를 보인 뒤 나머지를 연습으로 남긴다. 이 항목은 짝과 합과 부정을 상수로 두므로 축약도 상수가 머리인 항의 축약이고, 에타 꼴은 다루지 않는다."
  - ref: open-logic-project-text
    loc: "Reduction 절, content/proof-theory/propositions-as-types/reduction.tex:11–181; Type Preservation 절, content/proof-theory/propositions-as-types/type-preservation.tex:11–96"
    checked: original
    note: "출처는 논리곱, 논리합, 조건문의 돌아가는 길을 없애는 축약과, 논리합 제거 뒤의 제거를 안으로 옮기는 치환 변환(permutation conversion)을 정하고 유형이 지켜진다는 것을 보인다. 이 항목은 치환 변환을 넣지 않았다. '베타–델타 정규형에도 돌아가는 길이 남을 수 있다'의 항은 치환 변환이 줄이는 꼴이다. 논리합의 축약의 결과를 출처는 대입으로, 이 항목은 적용으로 적는다. 뒤에 베타 축약 한 걸음을 더하면 대입이 된다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
상수 $\mathsf{pair}$, $\mathsf{pr}_1$, $\mathsf{pr}_2$, $\mathsf{in}_1$, $\mathsf{in}_2$, $\mathsf{case}$, $\mathsf{abort}$, $\mathsf{neg}$, $\mathsf{unneg}$과 $\Gamma \vdash_{\mathrm i} M : A$는 [[curry-howard-correspondence|커리–하워드 대응]]의 것이고, 유형과 유형 맥락 $\Gamma$는 [[simply-typed-lambda-terms|단순 유형]]의 것이다. 적용과 추상화에 맞는 관계, $R_\Lambda$, $\to_\beta$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\to^n$, $\twoheadrightarrow$, 정규형은 [[confluence-of-a-relation|합류하는 관계]]의 것, 강정규화와 $\mathrm{SN}$은 [[strongly-normalizing-term|강정규화하는 항]]의 것이다. $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것이고, $L$, $M$, $M'$, $N$은 [[lambda-term|람다 항]], $|M|$은 그 길이이다. $n$은 수이고 $A$는 유형이다.

**델타 축약.** 다음 다섯 꼴의 쌍 전체의 집합을 $B_\delta \subseteq \Lambda \times \Lambda$라 한다($L$, $M$, $N$은 모든 항이다).
$$
\begin{aligned}
&(\mathsf{pr}_1(\mathsf{pair}\,M\,N),\ M), \\
&(\mathsf{pr}_2(\mathsf{pair}\,M\,N),\ N), \\
&(\mathsf{case}\,(\mathsf{in}_1L)\,M\,N,\ ML), \\
&(\mathsf{case}\,(\mathsf{in}_2L)\,M\,N,\ NL), \\
&(\mathsf{unneg}\,(\mathsf{neg}\,M),\ M)
\end{aligned}
$$
이 쌍의 왼쪽 성분을 **델타 레덱스**(delta redex)라 한다. $B_\delta$를 포함하고 적용과 추상화에 맞는 가장 작은 관계 $\operatorname{Clo}_{R_\Lambda}(B_\delta)$를 $\to_\delta$로 쓰고, $M \to_\delta M'$이면 $M$이 $M'$으로 **델타 축약의 한 걸음**에 간다고 한다. 합집합 $\to_\beta \cup \to_\delta$를 $\to_{\beta\delta}$로, 그 여러 걸음을 $\twoheadrightarrow_{\beta\delta}$로 쓰고, $\to_{\beta\delta}$에 대한 정규형을 **베타–델타 정규형**이라 한다.

다음이 성립한다.

1. (델타 레덱스의 유형) $(M, M') \in B_\delta$이고 $\Gamma \vdash_{\mathrm i} M : A$이면 $\Gamma \vdash_{\mathrm i} M' : A$이다.
2. (결론은 그대로이다) $\Gamma \vdash_{\mathrm i} M : A$이고 $M \twoheadrightarrow_{\beta\delta} M'$이면 $\Gamma \vdash_{\mathrm i} M' : A$이다.
3. (쓰는 가정은 늘지 않는다) $M \twoheadrightarrow_{\beta\delta} M'$이면 $\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$이다.
4. (베타 축약만 쓸 때) $\Gamma \vdash_{\mathrm i} M : A$이면 $M \in \mathrm{SN}$이고, $M$은 베타 정규형을 정확히 하나 가지며 그것도 $\Gamma$에서 유형 $A$를 갖는다.
5. (델타 축약만 쓸 때) $M \to_\delta^n M'$이면 $|M'| + 4n \le |M|$이다. 따라서 유형을 갖는지와 관계없이 모든 항이 $\to_\delta$에 대해 강정규화한다.
:::

:::english
Here $L$, $M$, $M'$, $N$ are lambda terms, $|M|$ is the length of $M$, $n$ is a number and $A$ is a type.

**Delta reduction.** Let $B_\delta \subseteq \Lambda \times \Lambda$ be the set of all pairs of the following five forms ($L$, $M$, $N$ range over all terms).
$$
\begin{aligned}
&(\mathsf{pr}_1(\mathsf{pair}\,M\,N),\ M), \\
&(\mathsf{pr}_2(\mathsf{pair}\,M\,N),\ N), \\
&(\mathsf{case}\,(\mathsf{in}_1L)\,M\,N,\ ML), \\
&(\mathsf{case}\,(\mathsf{in}_2L)\,M\,N,\ NL), \\
&(\mathsf{unneg}\,(\mathsf{neg}\,M),\ M)
\end{aligned}
$$
The left component of such a pair is called a **delta redex**. The least compatible relation containing $B_\delta$, namely $\operatorname{Clo}_{R_\Lambda}(B_\delta)$, is written $\to_\delta$, and if $M \to_\delta M'$ we say that $M$ goes to $M'$ by **one step of delta reduction**. The union $\to_\beta \cup \to_\delta$ is written $\to_{\beta\delta}$, its many-step relation $\twoheadrightarrow_{\beta\delta}$, and a normal form for $\to_{\beta\delta}$ is called a **beta-delta normal form**.

The following hold.

1. (Types of delta redexes) If $(M, M') \in B_\delta$ and $\Gamma \vdash_{\mathrm i} M : A$, then $\Gamma \vdash_{\mathrm i} M' : A$.
2. (The conclusion is preserved) If $\Gamma \vdash_{\mathrm i} M : A$ and $M \twoheadrightarrow_{\beta\delta} M'$, then $\Gamma \vdash_{\mathrm i} M' : A$.
3. (No new assumptions are used) If $M \twoheadrightarrow_{\beta\delta} M'$, then $\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$.
4. (Beta reduction alone) If $\Gamma \vdash_{\mathrm i} M : A$, then $M \in \mathrm{SN}$, and $M$ has exactly one beta normal form, which also has type $A$ in $\Gamma$.
5. (Delta reduction alone) If $M \to_\delta^n M'$, then $|M'| + 4n \le |M|$. Hence every term, typable or not, is strongly normalizing for $\to_\delta$.
:::

## 직관

$A$와 $B$를 따로 증명해 $(A \land B)$를 만든 다음 곧바로 $A$를 꺼냈다면, $B$의 증명은 할 필요가 없었습니다. 처음에 한 $A$의 증명만 남기면 됩니다. 이렇게 연결사를 넣은 규칙 바로 뒤에 그 연결사를 빼는 규칙이 오는 자리를 증명의 돌아가는 길로 봅니다. 증명 항에서는 $\mathsf{pr}_1(\mathsf{pair}\,M\,N)$ 꼴이고, 이것을 $M$으로 바꾸는 것이 길을 줄이는 일입니다.

조건문에서 돌아가는 길은 베타 레덱스입니다. $A$를 가정해 $B$를 얻고 $A \to B$로 묶은 뒤 $A$의 증명을 넣어 $B$를 얻었다면, 처음부터 $A$를 쓰는 자리마다 그 증명을 끼워 넣으면 됩니다. 논리합에서는 어느 쪽인지 알면서 경우를 나눈 자리, 부정에서는 $A \to \bot$을 $\neg A$로 바꾸었다가 되돌린 자리입니다. 거짓 상수에는 넣는 규칙이 없으므로 $\mathsf{abort}$에 대한 축약도 없습니다.

비유하면 가게에서 물건을 상자에 담아 포장했다가 문을 나서기 전에 다시 뜯는 일입니다. 포장을 생략해도 손에 든 물건은 같습니다. (2)가 그것입니다. (3)은 길을 줄이면서 새 재료가 필요해지지는 않는다는 것이고, 쓰던 재료가 필요 없어질 수는 있습니다.

길을 줄인다고 항이 꼭 짧아지지는 않습니다. 델타 축약에서는 (5)에 의해 언제나 짧아지지만, 베타 축약에서는 $A$를 여러 번 쓰면 $A$의 증명이 그만큼 복사됩니다. 그래서 (4)의 증명에는 길이가 아니라 앞 단원의 강정규화 정리가 필요합니다.

## 증명

:::idea
(1)은 커리–하워드 대응의 (2)로 인수의 유형을 되읽어 확인한다. (2), (3), (5)는 원하는 결론을 $\Lambda$ 위의 관계로 적고, 그 관계가 $B_\delta$를 포함하고 적용과 추상화에 맞는다는 것만 확인하면 $\to_\delta$를 포함한다는 데서 나온다.
:::

:::hint
"모든 $\Gamma$와 $A$에서, $\Gamma \vdash_{\mathrm i} M : A$이면 $\Gamma \vdash_{\mathrm i} M' : A$이다"를 만족하는 쌍 $(M, M')$ 전체를 관계로 본다. $\lambda$를 붙일 때 맥락이 바뀌므로 "모든 $\Gamma$"가 필요하다.
:::

:::proof
커리–하워드 대응의 진술을 "대응의 (2)", [[generation-and-substitution-for-typing|유형의 되읽기와 대입]]의 진술을 "되읽기의 (1)", 베타 축약의 진술을 "베타의 (6)"처럼 인용한다. $\to_\delta$는 $B_\delta$를 포함하고 적용과 추상화에 맞는 관계 가운데 가장 작은 것이므로([[closure-under-operations|닫힘]]의 (3)), 그런 관계는 모두 $\to_\delta$를 포함한다. 이것을 (가)라 하자.

**(1)** 다섯 꼴을 차례로 본다. 논리식의 같음에서 성분의 같음을 얻을 때는 [[unique-readability-of-propositional-formulas|유일한 읽기]]의 (5)를 쓴다.

- $\Gamma \vdash_{\mathrm i} \mathsf{pr}_1(\mathsf{pair}\,M\,N) : A$이면 대응의 (2)의 (ii)에 의해 $\Gamma \vdash_{\mathrm i} \mathsf{pair}\,M\,N : (A \land B)$인 $B$가 있다. 대응의 (2)의 (i)에 의해 $(A \land B) = (A' \land B')$이고 $\Gamma \vdash_{\mathrm i} M : A'$인 $A'$, $B'$이 있다. $A' = A$이므로 $\Gamma \vdash_{\mathrm i} M : A$이다.
- $\Gamma \vdash_{\mathrm i} \mathsf{pr}_2(\mathsf{pair}\,M\,N) : A$이면 $\Gamma \vdash_{\mathrm i} \mathsf{pair}\,M\,N : (B \land A)$인 $B$가 있고, $(B \land A) = (A' \land B')$이고 $\Gamma \vdash_{\mathrm i} N : B'$인 $A'$, $B'$이 있다. $B' = A$이다.
- $\Gamma \vdash_{\mathrm i} \mathsf{case}\,(\mathsf{in}_1L)\,M\,N : A$이면 대응의 (2)의 (iv)에 의해 $\mathsf{in}_1L$, $M$, $N$이 $\Gamma$에서 차례로 유형 $(B \lor C)$, $B \to A$, $C \to A$를 갖는 $B$, $C$가 있다. 대응의 (2)의 (iii)에 의해 $(B \lor C) = (B' \lor C')$이고 $\Gamma \vdash_{\mathrm i} L : B'$인 $B'$, $C'$이 있다. $B' = B$이므로 적용의 규칙에 의해 $\Gamma \vdash_{\mathrm i} ML : A$이다.
- $\Gamma \vdash_{\mathrm i} \mathsf{case}\,(\mathsf{in}_2L)\,M\,N : A$이면 $\mathsf{in}_2L$, $M$, $N$이 유형 $(B \lor C)$, $B \to A$, $C \to A$를 갖는 $B$, $C$가 있고, 대응의 (2)의 (iii)에 의해 $\Gamma \vdash_{\mathrm i} L : C$이다. 따라서 $\Gamma \vdash_{\mathrm i} NL : A$이다.
- $\Gamma \vdash_{\mathrm i} \mathsf{unneg}\,(\mathsf{neg}\,M) : A$이면 대응의 (2)의 (vi)에 의해 $A = (B \to \bot)$이고 $\Gamma \vdash_{\mathrm i} \mathsf{neg}\,M : \neg B$인 $B$가 있다. 다시 (vi)에 의해 $\neg B = \neg B'$이고 $\Gamma \vdash_{\mathrm i} M : B' \to \bot$인 $B'$이 있다. $B' = B$이므로 $\Gamma \vdash_{\mathrm i} M : A$이다.

**(2)** 모든 $\Gamma$와 $A$에서 "$\Gamma \vdash_{\mathrm i} M : A$이면 $\Gamma \vdash_{\mathrm i} M' : A$"인 쌍 $(M, M')$ 전체의 관계를 $S$라 하자. (1)에 의해 $B_\delta \subseteq S$이다. $S$는 적용과 추상화에 맞는다. $M \mathrel{S} M'$이라 하자. $\Gamma \vdash_{\mathrm i} MN : A$이면 되읽기의 (1)의 (iv)에 의해 $M$, $N$의 유형이 $B \to A$, $B$인 $B$가 있고, $M'$의 유형도 $B \to A$이므로 $\Gamma \vdash_{\mathrm i} M'N : A$이다. $\Gamma \vdash_{\mathrm i} NM : A$이면 $N$, $M$의 유형이 $B \to A$, $B$인 $B$가 있고, $M'$의 유형도 $B$이므로 $\Gamma \vdash_{\mathrm i} NM' : A$이다. $\Gamma \vdash_{\mathrm i} \lambda M : A$이면 되읽기의 (1)의 (iii)에 의해 $A = (B \to C)$이고 $B \cdot \Gamma \vdash_{\mathrm i} M : C$이며, 맥락 $B \cdot \Gamma$에서 $M \mathrel{S} M'$을 써서 $B \cdot \Gamma \vdash_{\mathrm i} M' : C$, 따라서 $\Gamma \vdash_{\mathrm i} \lambda M' : A$이다.

(가)에 의해 $\to_\delta$는 $S$에 포함되고, [[subject-reduction|주어 축약]]의 (1)에 의해 $\to_\beta$도 $S$에 포함된다. 그러므로 $\to_{\beta\delta}$의 한 걸음은 유형을 지키고, 걸음의 수에 대한 [[mathematical-induction|귀납법]]으로 여러 걸음도 그렇다.

**(3)** $\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$인 쌍 $(M, M')$ 전체의 관계는 $\operatorname{FV}$의 등식에 의해 적용과 추상화에 맞는다. 상수의 자유 변수는 없으므로 $B_\delta$의 다섯 꼴에서 오른쪽 항의 자유 변수는 왼쪽 항의 자유 변수이다. (가)에 의해 $\to_\delta$의 한 걸음에서 성립하고, $\to_\beta$의 한 걸음에서는 베타의 (6)이다. 걸음의 수에 대한 귀납법을 쓴다.

**(4)** $\mathcal{T}_{\mathrm i}$도 상수의 유형 배정이므로 [[strong-normalization-of-simple-types|단순 유형의 강정규화]]의 (3)과 (4)를 쓸 수 있다.

**(5)** $|M'| + 4 \le |M|$인 쌍 $(M, M')$ 전체의 관계를 $S$라 하자. 람다 항의 (4)에 의해 $|MN| = 1 + |M| + |N|$이고 $|\lambda M| = 1 + |M|$이므로 $S$는 적용과 추상화에 맞는다. 상수의 길이는 $1$이므로
$$
\begin{aligned}
&|\mathsf{pr}_i(\mathsf{pair}\,M\,N)| = 5 + |M| + |N|, \\
&|\mathsf{case}\,(\mathsf{in}_iL)\,M\,N| \\
&\quad = 6 + |L| + |M| + |N|, \\
&|\mathsf{unneg}\,(\mathsf{neg}\,M)| = 4 + |M|
\end{aligned}
$$
이다($i = 1, 2$). $|ML| = 1 + |M| + |L|$이고 $|NL| = 1 + |N| + |L|$이며 항의 길이는 $1$ 이상이므로, 다섯 꼴에서 길이는 차례로 적어도 $6$, $6$, $6$, $6$, $4$만큼 줄어든다. 따라서 $B_\delta \subseteq S$이고 (가)에 의해 $\to_\delta$는 $S$에 포함된다. 걸음의 수에 대한 귀납법으로 첫 문장을 얻는다. 특히 $n \le |M|$이므로 $M$에서 시작하는 $\to_\delta$의 열의 길이에 상한이 있고, $M$은 $\to_\delta$에 대해 강정규화한다.
:::

:::remark[두 축약을 섞을 때]
(4)와 (5)는 두 축약을 따로 쓸 때의 것입니다. 둘을 섞은 $\to_{\beta\delta}$에 대해 증명 항이 강정규화하는지는 이 둘에서 바로 나오지 않습니다. 베타 축약은 항을 길게 만들 수 있고, 델타 축약은 새 베타 레덱스를 만들 수 있기 때문입니다. 이 강의는 그 물음을 다루지 않습니다.
:::

## 예시와 반례

:::example[베타와 델타가 번갈아 나오는 경우]
맥락 $\langle A \rangle$에서 $(B \lor A)$를 돌아서 증명한 항
$$
\begin{aligned}
M = \mathsf{case}\,&(\mathsf{in}_1v_0) \\
&(\lambda(\mathsf{in}_2v_0))\,(\lambda(\mathsf{in}_1v_0))
\end{aligned}
$$
을 줄여 봅니다. $\mathsf{in}_1v_0$의 유형은 $(A \lor B)$이고 두 함수의 유형은 $A \to (B \lor A)$, $B \to (B \lor A)$입니다. $M$은 추상화를 적용한 곳이 없어 베타 정규형이지만
$$
M \to_\delta (\lambda(\mathsf{in}_2v_0))v_0 \to_\beta \mathsf{in}_2v_0
$$
입니다. 델타 축약이 베타 레덱스를 만들었고, 남은 항은 $A$에서 바로 $(B \lor A)$를 얻는 증명입니다.
:::

:::counterexample[쓰던 가정이 필요 없어지는 경우]
맥락 $\langle A, B \rangle$에서 $\mathsf{pr}_1(\mathsf{pair}\,v_0\,v_1) \to_\delta v_0$입니다. 왼쪽의 자유 변수는 $v_0$, $v_1$이고 오른쪽은 $v_0$뿐이어서, (3)의 포함은 등호가 아닐 수 있습니다. 커리–하워드 대응의 (4)의 (i)로 읽으면, 축약 전에는 $A$, $B$에서 $A$를 도출했고 축약 뒤에는 $A$만으로 $A$를 도출한 것이 됩니다.
:::

:::counterexample[거꾸로 가면 유형이 없어질 수 있다]
$\mathsf{pr}_1(\mathsf{pair}\,v_0\,\boldsymbol{\Omega}) \to_\delta v_0$이고 오른쪽은 유형을 갖습니다. 그러나 $\boldsymbol{\Omega}$는 되읽기의 (5)에 의해 유형을 갖지 않으므로, 되읽기의 (1)의 마지막 문장에 의해 왼쪽도 유형을 갖지 않습니다. (2)의 화살표는 뒤집을 수 없습니다.
:::

:::counterexample[베타–델타 정규형에도 돌아가는 길이 남을 수 있다]
$p$가 명제 변수이고 맥락이 $\langle (p \lor p) \rangle$일 때, $K = \lambda(\mathsf{pair}\,v_0\,v_0)$으로 두면
$$\mathsf{pr}_1(\mathsf{case}\,v_0\,K\,K)$$
의 유형은 $p$입니다. 경우를 나누어 양쪽에서 $(p \land p)$를 만든 뒤 $p$를 꺼낸 증명입니다. $\mathsf{case}$의 첫 인수가 변수이고 $\mathsf{pr}_1$의 인수는 짝이 아니며 추상화를 적용한 곳도 없으므로 이 항은 베타–델타 정규형입니다. 그런데 가운데의 $(p \land p)$는 가정 $(p \lor p)$의 [[subformula-and-occurring-variables|부분논리식]]도 결론 $p$의 부분논리식도 아닙니다. 짧은 증명 $\mathsf{case}\,v_0\,\mathsf{I}\,\mathsf{I}$가 있지만 이 항목의 축약으로는 거기에 갈 수 없습니다. 출처 가운데 하나는 $\mathsf{pr}_1$을 두 경우의 안으로 옮기는 변환을 따로 둡니다.
:::

## 확인 질문

:::check[맥락 $\langle \bot, B, A \rangle$에서 $\mathsf{unneg}\,(\mathsf{neg}\,(\lambda v_1))\,v_2$를 베타–델타 정규형까지 줄이고, 쓰는 가정이 어떻게 바뀌는지 말하라.]
$\mathsf{unneg}\,(\mathsf{neg}\,(\lambda v_1)) \to_\delta \lambda v_1$이므로 $(\lambda v_1)v_2$가 되고, 베타 축약으로 $v_1[v_2] = v_0$이 됩니다. 처음 항의 자유 변수는 $v_0$과 $v_2$, 곧 가정 $\bot$과 $A$이고($\lambda$ 안의 $v_1$은 바깥의 $v_0$입니다), 마지막 항이 쓰는 가정은 $\bot$뿐입니다. 유형은 끝까지 $\bot$입니다.
:::

:::check[(5)의 부등식 $|M'| + 4n \le |M|$에서 등호가 성립하는 예를 $n = 2$일 때 하나 들어라.]
$M = \mathsf{unneg}\,(\mathsf{neg}\,(\mathsf{unneg}\,(\mathsf{neg}\,v_0)))$의 길이는 $9$이고, 두 걸음에 길이 $1$인 $v_0$이 됩니다. $1 + 4 \cdot 2 = 9$입니다.
:::
