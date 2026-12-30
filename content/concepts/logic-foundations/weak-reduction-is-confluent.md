---
title: 약한 축약의 합류
title_en: Confluence of Weak Reduction
aliases: [조합 논리의 처치–로서 정리, 약한 축약의 처치–로서 정리, Church–Rosser theorem for combinatory logic, confluence of weak reduction]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 조합항의 약한 축약은 합류한다. 서로 겹치지 않는 자리를 동시에 줄이는 관계를 만들고, 처음에 있던 자리를 모두 줄인 항이 언제나 만나는 자리가 된다는 것을 보인다. 그래서 약한 동치인 두 정규형은 같고, 𝐒와 𝐊는 약한 동치가 아니며, 인수가 모자란 머리의 항은 인수끼리 견주어 약한 동치인지 알 수 있다.
requires: [combinatory-term-and-weak-reduction, confluence-of-a-relation, closure-under-operations, lambda-term, strong-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "5.3절 Combinatory algebras, Exercise 20 과 Corollary 5.7, p.43"
    checked: original
    note: "출처는 합류를 연습문제로 두고, 나란한 한 걸음을 정해 다이아몬드 성질을 보이라는 도움말을 준다. (2)의 둘째 문장이 Corollary 5.7 이다."
  - ref: cslib-lean
    loc: "Cslib/Languages/CombinatoryLogic/Confluence.lean:56–65, ParallelReduction; 111–141, 되읽기; 147, parallelReduction_diamond; 222, MRed.diamond"
    checked: original
    note: "출처의 나란한 축약은 레덱스를 줄이는 규칙에서 성분을 함께 줄이지 않고, 다이아몬드 성질을 두 축약의 경우를 짝지어 보인다. 이 항목은 성분도 함께 줄이는 관계를 쓰고, 모두 줄인 항 하나로 만난다는 것을 보인다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 조합항과 순수한 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
조합항과 그 집합 $\mathrm{CL}$, $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I}$, $\to_{\mathrm{w}}$, $\twoheadrightarrow_{\mathrm{w}}$, $=_{\mathrm{w}}$, 막혀 있는 쌍은 [[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 것이고, 합류와 정규형은 [[confluence-of-a-relation|합류하는 관계]]의 것이다. $M$, $N$, $P$, $Q$와 첨자를 붙인 것은 조합항이고 $k$, $l$, $n$, $m$은 수이다.

$\to_{\mathrm{w}}$는 합류한다. 곧 $M \twoheadrightarrow_{\mathrm{w}} N$이고 $M \twoheadrightarrow_{\mathrm{w}} P$이면 $N \twoheadrightarrow_{\mathrm{w}} Q$이고 $P \twoheadrightarrow_{\mathrm{w}} Q$인 조합항 $Q$가 있다.

따라서 다음이 성립한다.

1. (공통으로 가는 항) $M =_{\mathrm{w}} N$인 것은 정확히 $M \twoheadrightarrow_{\mathrm{w}} Q$이고 $N \twoheadrightarrow_{\mathrm{w}} Q$인 조합항 $Q$가 있을 때이다.
2. (정규형의 유일성) $N$이 정규형이고 $M =_{\mathrm{w}} N$이면 $M \twoheadrightarrow_{\mathrm{w}} N$이다. 정규형 $M$, $N$이 $M =_{\mathrm{w}} N$이면 $M = N$이다. 특히 조합항이 갖는 정규형은 많아야 하나이다.
3. (모두 같지는 않다) $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I}$는 어느 둘도 약한 동치가 아니다. $n \ne m$이면 $v_n$과 $v_m$은 약한 동치가 아니다.
4. (막힌 머리) $(a, k)$와 $(b, l)$이 막혀 있다고 하자. $aM_1 \cdots M_k =_{\mathrm{w}} bN_1 \cdots N_l$인 것은 정확히 $a = b$이고 $k = l$이며 $1 \le i \le k$인 모든 $i$에서 $M_i =_{\mathrm{w}} N_i$일 때이다. 특히 $\mathbf{K}M =_{\mathrm{w}} \mathbf{K}N$인 것은 정확히 $M =_{\mathrm{w}} N$일 때이다.
:::

:::english
Combinatory terms and their set $\mathrm{CL}$, the terms $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I}$, the relations $\to_{\mathrm{w}}$, $\twoheadrightarrow_{\mathrm{w}}$, $=_{\mathrm{w}}$ and stuck pairs are as in "combinatory terms and weak reduction"; confluence and normal forms are as in "confluent relation". $M$, $N$, $P$, $Q$, with or without subscripts, are combinatory terms, and $k$, $l$, $n$, $m$ are numbers.

$\to_{\mathrm{w}}$ is confluent. That is, if $M \twoheadrightarrow_{\mathrm{w}} N$ and $M \twoheadrightarrow_{\mathrm{w}} P$, then there is a combinatory term $Q$ with $N \twoheadrightarrow_{\mathrm{w}} Q$ and $P \twoheadrightarrow_{\mathrm{w}} Q$.

Hence the following hold.

1. (A common reduct) $M =_{\mathrm{w}} N$ exactly when there is a combinatory term $Q$ with $M \twoheadrightarrow_{\mathrm{w}} Q$ and $N \twoheadrightarrow_{\mathrm{w}} Q$.
2. (Uniqueness of normal forms) If $N$ is a normal form and $M =_{\mathrm{w}} N$, then $M \twoheadrightarrow_{\mathrm{w}} N$. If $M$ and $N$ are normal forms with $M =_{\mathrm{w}} N$, then $M = N$. In particular a combinatory term has at most one normal form.
3. (Not everything is equal) No two of $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I}$ are weakly equivalent. If $n \ne m$, then $v_n$ and $v_m$ are not weakly equivalent.
4. (Stuck heads) Let $(a, k)$ and $(b, l)$ be stuck. Then $aM_1 \cdots M_k =_{\mathrm{w}} bN_1 \cdots N_l$ exactly when $a = b$, $k = l$ and $M_i =_{\mathrm{w}} N_i$ for all $i$ with $1 \le i \le k$. In particular $\mathbf{K}M =_{\mathrm{w}} \mathbf{K}N$ exactly when $M =_{\mathrm{w}} N$.
:::

## 직관

조합항에서 줄일 수 있는 자리는 $\mathbf{K}MN$이거나 $\mathbf{S}MNP$입니다. 두 자리가 있으면 하나가 다른 하나의 인수 안에 통째로 들어 있거나, 서로 떨어져 있습니다. 반쯤 걸쳐 겹치는 일은 없습니다. 그래서 한 자리를 줄여도 다른 자리는 그대로 남거나, 버려지거나, 두 벌로 복사될 뿐입니다.

두 벌로 복사되는 일이 있으므로 한 걸음씩 갈라진 것을 언제나 한 걸음씩으로 만나게 할 수는 없습니다. $\mathbf{S}MNP$에서 $P$ 안을 먼저 줄이면 한 걸음이지만, 바깥을 먼저 줄이면 $P$가 두 벌이 되어 두 번 줄여야 합니다. 그래서 여러 자리를 동시에 줄이는 것을 한 번으로 치는 관계를 씁니다. 숙제를 어떤 순서로 하든 처음에 받은 숙제를 다 끝낸 상태는 하나인 것처럼, 처음에 있던 자리를 모두 줄인 항이 만나는 곳이 됩니다.

람다 항의 처치–로서 정리와 줄거리가 같지만 더 짧습니다. $(\lambda M)N$을 줄이면 대입이 일어나서 나란한 축약이 대입에 맞는지를 따로 증명해야 했습니다. 여기서는 $MP(NP)$라는 적용뿐이라 그 단계가 없습니다.

## 증명

:::idea
여러 자리를 동시에 줄이는 관계 $\triangleright_{\mathrm{w}}$를 정하고, 처음에 있던 자리를 모두 줄인 항 $M^\circ$를 정합니다. $M \triangleright_{\mathrm{w}} N$이면 $N \triangleright_{\mathrm{w}} M^\circ$라는 것을 보이면 다이아몬드 성질이 나옵니다.
:::

:::hint
$\mathbf{K}M \triangleright_{\mathrm{w}} X$이면 $X$는 $\mathbf{K}M'$ 꼴일 수밖에 없습니다. $\mathbf{K}$에 인수가 하나뿐이라 머리에서는 아무 일도 일어나지 않기 때문입니다. $\mathbf{S}MN$도 같은 방법으로 보세요.
:::

:::hint
(4)는 (1)로 공통으로 가는 항을 잡고 그 꼴을 양쪽에서 읽습니다.
:::

:::proof
조합항과 약한 축약의 진술을 "조합항의 (1)", 합류하는 관계의 진술을 "관계의 (7)"처럼 인용한다.

**나란한 약한 축약.** $\mathrm{CL} \times \mathrm{CL}$ 위의 다음 규칙을 생각한다. 글자는 모든 조합항이다.
- 전제가 $(M, M')$, $(N, N')$이고 결론이 $(MN, M'N')$인 규칙
- 전제가 $(M, M')$이고 결론이 $(\mathbf{K}MN, M')$인 규칙
- 전제가 $(M, M')$, $(N, N')$, $(P, P')$이고 결론이 $(\mathbf{S}MNP, M'P'(N'P'))$인 규칙

$\mathrm{CL}$의 원자 항 $a$마다 쌍 $(a, a)$를 모은 집합의, 이 규칙들에 대한 [[closure-under-operations|닫힘]]을 $\triangleright_{\mathrm{w}}$라 하자. 닫힘의 (5)에 의해 $X \triangleright_{\mathrm{w}} Y$이면 $X = Y$가 원자 항이거나, $(X, Y)$는 전제가 $\triangleright_{\mathrm{w}}$에 드는 규칙의 결론이다. $X$가 원자 항이면 $Y = X$이다. $X = AB$가 첫째 규칙의 결론이면 $Y = A'B'$이고 $A \triangleright_{\mathrm{w}} A'$, $B \triangleright_{\mathrm{w}} B'$이다. 둘째나 셋째 규칙의 결론이면 $A$는 $\mathbf{K}M$이나 $\mathbf{S}MN$ 꼴이다.

*사실 가.* $\mathbf{K}M \triangleright_{\mathrm{w}} Y$이면 $Y = \mathbf{K}M'$이고 $M \triangleright_{\mathrm{w}} M'$인 $M'$이 있다. $\mathbf{S}MN \triangleright_{\mathrm{w}} Y$이면 $Y = \mathbf{S}M'N'$이고 $M \triangleright_{\mathrm{w}} M'$, $N \triangleright_{\mathrm{w}} N'$인 $M'$, $N'$이 있다. $\mathbf{K}$, $\mathbf{S}$, $\mathbf{S}M$은 조합항의 (1)의 유일성에 의해 $\mathbf{K}M_1$ 꼴도 $\mathbf{S}M_1N_1$ 꼴도 아니다. 따라서 $\mathbf{K}M$, $\mathbf{S}M$, $\mathbf{S}MN$은 첫째 규칙의 결론일 수만 있고, 원자 항에서는 바뀌는 것이 없으므로 사실 가가 나온다.

*사실 나. 모든 $M$에서 $M \triangleright_{\mathrm{w}} M$이고, $M \to_{\mathrm{w}} M'$이면 $M \triangleright_{\mathrm{w}} M'$이고, $M \triangleright_{\mathrm{w}} M'$이면 $M \twoheadrightarrow_{\mathrm{w}} M'$이다.* 첫 주장은 첫째 규칙과 조합항의 (1)의 귀납이다. 이것과 세 규칙에 의해 $\triangleright_{\mathrm{w}}$는 적용에 맞고 $B_{\mathrm{w}}$를 포함하므로 둘째 주장이 나온다. 셋째 주장은 $\twoheadrightarrow_{\mathrm{w}}$가 쌍 $(a, a)$를 포함하고 세 규칙에 대해 닫혀 있다는 것에서 나온다. 첫째 규칙은 조합항의 (5)이다. $M \twoheadrightarrow_{\mathrm{w}} M'$이면 $\mathbf{K}MN \to_{\mathrm{w}} M \twoheadrightarrow_{\mathrm{w}} M'$이고, 셋째 규칙에서는 조합항의 (5)에 의해 $\mathbf{S}MNP \to_{\mathrm{w}} MP(NP) \twoheadrightarrow_{\mathrm{w}} M'P'(N'P')$이다.

**모두 줄인 항.** 조합항의 (2)로 함수 $\mathrm{CL} \to \mathrm{CL}$을 정하고 $M$에서의 값을 $M^\circ$로 쓴다. 원자 항 $a$에서 $a^\circ = a$로 두고, 적용에서는
$$
\begin{gathered}
(\mathbf{K}MN)^\circ = M^\circ, \\
(\mathbf{S}MNP)^\circ = M^\circ P^\circ (N^\circ P^\circ), \\
(AB)^\circ = A^\circ B^\circ
\end{gathered}
$$
가 되게 한다. 마지막 등식은 $A$가 $\mathbf{K}M$ 꼴도 $\mathbf{S}MN$ 꼴도 아닐 때의 것이다. 그런 함수가 있는 것은 다음과 같다. 조합항의 (2)의 $G$를 $((A, X), (B, Y))$에서 정한다. $A$가 $\mathbf{K}M$ 꼴이고 $X = \mathbf{K}X_1$이면 값을 $X_1$로, $A$가 $\mathbf{S}MN$ 꼴이고 $X = \mathbf{S}X_1X_2$이면 값을 $X_1Y(X_2Y)$로, 나머지에서는 $XY$로 둔다. $\mathbf{K}$, $\mathbf{S}$, $\mathbf{S}M$이 $\mathbf{K}M_1$ 꼴도 $\mathbf{S}M_1N_1$ 꼴도 아니므로 $(\mathbf{K}M)^\circ = \mathbf{K}M^\circ$이고 $(\mathbf{S}MN)^\circ = \mathbf{S}M^\circ N^\circ$이다. 따라서 위의 등식이 성립한다.

*사실 다. $M \triangleright_{\mathrm{w}} N$이면 $N \triangleright_{\mathrm{w}} M^\circ$이다.* 모든 $N$에 대한 주장으로 두고 $M$의 길이에 대한 [[strong-induction|강한 귀납법]]을 쓴다. [[lambda-term|람다 항]]의 (4)에 의해 적용의 두 성분은 전체보다 짧다. $M$이 원자 항이면 $N = M = M^\circ$이고 사실 나이다. $M = AB$라 하자.
- $A$가 $\mathbf{K}C$ 꼴도 $\mathbf{S}CD$ 꼴도 아니면 $N = A'B'$, $A \triangleright_{\mathrm{w}} A'$, $B \triangleright_{\mathrm{w}} B'$이다. 귀납 가정에 의해 $A'B' \triangleright_{\mathrm{w}} A^\circ B^\circ = M^\circ$이다.
- $A = \mathbf{K}C$라 하자. $M^\circ = C^\circ$이다. 첫째 규칙이면 사실 가에 의해 $N = \mathbf{K}C'B'$이고 $C \triangleright_{\mathrm{w}} C'$이다. 귀납 가정에 의해 $C' \triangleright_{\mathrm{w}} C^\circ$이므로 둘째 규칙에 의해 $N \triangleright_{\mathrm{w}} C^\circ$이다. 둘째 규칙이면 $N = C'$, $C \triangleright_{\mathrm{w}} C'$이고 귀납 가정에 의해 $N \triangleright_{\mathrm{w}} C^\circ$이다.
- $A = \mathbf{S}CD$라 하자. $M^\circ = C^\circ B^\circ(D^\circ B^\circ)$이다. 첫째 규칙이면 사실 가에 의해 $N = \mathbf{S}C'D'B'$이고, 셋째 규칙이면 $N = C'B'(D'B')$이다. 어느 쪽이나 $C \triangleright_{\mathrm{w}} C'$, $D \triangleright_{\mathrm{w}} D'$, $B \triangleright_{\mathrm{w}} B'$이므로 귀납 가정에 의해 $C' \triangleright_{\mathrm{w}} C^\circ$, $D' \triangleright_{\mathrm{w}} D^\circ$, $B' \triangleright_{\mathrm{w}} B^\circ$이다. 앞의 경우는 셋째 규칙, 뒤의 경우는 첫째 규칙을 세 번 써서 $N \triangleright_{\mathrm{w}} M^\circ$이다.

**합류.** $M \triangleright_{\mathrm{w}} N$이고 $M \triangleright_{\mathrm{w}} P$이면 사실 다에 의해 $N \triangleright_{\mathrm{w}} M^\circ$이고 $P \triangleright_{\mathrm{w}} M^\circ$이다. 곧 $\triangleright_{\mathrm{w}}$는 다이아몬드 성질을 갖는다. 사실 나와 관계의 (7)에 의해 $\to_{\mathrm{w}}$는 합류한다.

**(1)** 관계의 (9)이다.

**(2)** 관계의 (10)이다.

**(3)** $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I} = \mathbf{S}\mathbf{K}\mathbf{K}$와 변수는 조합항의 (4)와 (9)에 의해 정규형이고 서로 다른 항이다. (2)를 쓴다.

**(4)** 오른쪽이 성립하면 조합항의 (5)를 $k$번 쓴다. 거꾸로 왼쪽이 성립하면 (1)의 $Q$를 잡는다. 조합항의 (7)에 의해 $Q = aM_1' \cdots M_k' = bN_1' \cdots N_l'$이고 $M_i \twoheadrightarrow_{\mathrm{w}} M_i'$, $N_i \twoheadrightarrow_{\mathrm{w}} N_i'$이다. 조합항의 (1)의 유일성에 의해 $a = b$, $k = l$, $M_i' = N_i'$이므로 $M_i =_{\mathrm{w}} N_i$이다. 마지막 문장은 $a = b = \mathbf{K}$, $k = l = 1$인 경우이다.
:::

## 예시와 반례

:::example[복사된 인수를 따라잡기]
$M = \mathbf{S}v_0v_1(\mathbf{K}v_2v_3)$에서 바깥을 먼저 줄이면 $v_0(\mathbf{K}v_2v_3)(v_1(\mathbf{K}v_2v_3))$이고, 안을 먼저 줄이면 $\mathbf{S}v_0v_1v_2$입니다. 앞의 것은 두 걸음, 뒤의 것은 한 걸음에 $v_0v_2(v_1v_2)$로 갑니다. 이것이 증명의 $M^\circ$입니다.
:::

:::example[약한 동치가 아님을 정규형으로 보이기]
$\mathbf{K}\mathbf{I}$와 $\mathbf{K}$는 정규형이고 서로 다른 항이므로 (2)에 의해 약한 동치가 아닙니다. $\mathbf{S}\mathbf{K}\mathbf{S}$와 $\mathbf{I} = \mathbf{S}\mathbf{K}\mathbf{K}$도 정규형이고 다르므로 약한 동치가 아닙니다. 그런데 $\mathbf{S}\mathbf{K}\mathbf{S}M \to_{\mathrm{w}} \mathbf{K}M(\mathbf{S}M) \to_{\mathrm{w}} M$이므로 인수를 하나 주면 $\mathbf{I}$와 같은 일을 합니다.
:::

:::counterexample[인수가 다 찬 머리에서는 인수를 견줄 수 없다]
$\mathbf{K}v_0v_1$과 $\mathbf{K}v_0v_2$는 둘 다 $v_0$으로 가므로 약한 동치이지만, 둘째 인수 $v_1$과 $v_2$는 약한 동치가 아닙니다. $(\mathbf{K}, 2)$는 막혀 있지 않으므로 (4)를 쓸 수 없는 경우입니다.
:::

## 확인 질문

:::check[$\mathbf{S}M =_{\mathrm{w}} \mathbf{K}N$인 조합항 $M$, $N$이 있는가?]
없습니다. $(\mathbf{S}, 1)$과 $(\mathbf{K}, 1)$이 막혀 있고 머리가 다르므로 (4)에 의해 약한 동치가 아닙니다.
:::

:::check[$(\mathbf{I}\mathbf{I}v_0)^\circ$는 $\mathbf{I}\mathbf{I}v_0$의 정규형인가?]
아닙니다. $\mathbf{I}\mathbf{I}v_0 = \mathbf{S}\mathbf{K}\mathbf{K}\mathbf{I}v_0$에서 처음에 줄일 수 있는 자리는 $\mathbf{S}\mathbf{K}\mathbf{K}\mathbf{I}$ 하나이고, 그것을 줄인 $\mathbf{K}\mathbf{I}(\mathbf{K}\mathbf{I})v_0$이 $(\mathbf{I}\mathbf{I}v_0)^\circ$입니다. 여기에는 줄일 자리가 새로 생겨 있고, 계속 줄이면 정규형 $v_0$에 닿습니다.
:::
