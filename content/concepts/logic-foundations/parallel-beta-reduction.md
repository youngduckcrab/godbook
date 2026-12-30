---
title: 나란한 베타 축약
title_en: Parallel Beta Reduction
aliases: [나란한 축약, 병렬 축약, parallel reduction, parallel beta reduction, simultaneous reduction]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 람다 항에 처음부터 있던 베타 레덱스 가운데 원하는 만큼을 한꺼번에 바꾸는 관계를 네 규칙으로 정한다. 이 관계는 베타 축약의 한 걸음보다 넓고 여러 걸음보다 좁아서, 여러 걸음을 만들면 베타 축약의 여러 걸음과 같다. 항과 넣는 항을 동시에 줄여도 한 번의 나란한 축약이라는 것을 보인다.
requires: [beta-reduction, confluence-of-a-relation, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, named-abstraction, closure-under-operations, strong-induction]
sources:
  - ref: selinger-lambda-calculus
    loc: "4.4절 Proof of the Church-Rosser Theorem, 나란한 축약의 정의, p.32, Lemma 4.6, p.32–33, Lemma 4.7, p.34, Exercise 14, p.37"
    checked: original
    note: "출처의 관계는 베타와 에타를 함께 다루어 규칙이 하나 더 있다. 이 항목은 베타만 다룬다. (2)는 출처의 연습문제 14 이고 (3)은 Lemma 4.6 의 베타 부분이다. (4)에 해당하는 Lemma 4.7 은 이름 있는 변수 하나에 넣는 대입에 대한 것이다."
  - ref: plfa
    loc: "Confluence 장, Parallel Reduction 절, Equivalence between parallel reduction and reduction 절, Substitution lemma for parallel reduction 절, src/plfa/part2/Confluence.lagda.md:73–118, 153–240, 244–413"
    checked: original
    note: "출처의 _⇛_ 가 이 항목의 관계이고 상수는 없다. (2)는 par-refl(115), (3)은 beta-par(161), par-betas(191), pars-betas(235), (4)는 subst-par(346)와 sub-par(408)이다. 출처는 나란한 축약의 유도에 대한 귀납법으로 증명하고, 이 항목은 항의 길이에 대한 귀납법으로 증명한다."
  - ref: open-logic-project-text
    loc: "Parallel β-reduction 절, 첫 Definition, Theorem thm:refl, Lemma lem:comp, content/lambda-calculus/church-rosser/parallel-beta-reduction.tex:16–49, 74–104; β-reduction 절, content/lambda-calculus/church-rosser/beta-reduction.tex:13–25"
    checked: original
    note: "thm:refl 이 (2), lem:comp 가 (4)를 이름 있는 변수 하나에 넣는 대입으로 적은 것이고, beta-reduction.tex 의 보조정리들이 (3)이다. thm:refl 의 증명과 lem:comp 의 증명의 일부는 연습문제로 둔다. 반례 '두 번에 갈 수 있지만 한 번에는 갈 수 없는 항' 의 항은 출처의 (λf.fx)(λy.y) (32–37행)를 드브라윈 지표로 적은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관과 반례의 제목, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, 상수, 원자 항, [[lambda-term|람다 항]]과 그 집합 $\Lambda$는 람다 항 항목의 것이고, $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $M[N/x]$는 [[named-abstraction|이름 있는 추상화]]의 것이다. $\to_\beta$, $\twoheadrightarrow_\beta$, 베타 레덱스는 [[beta-reduction|베타 축약]]의 것이다. $M$, $N$, $P$, $L$은 항이다.

**나란한 베타 축약.** $\Lambda \times \Lambda$ 위의 다음 규칙 전체를 생각한다. $M$, $M'$, $N$, $N'$은 모든 항이다.
- 전제가 $(M, M')$, $(N, N')$이고 결론이 $(MN, M'N')$인 규칙
- 전제가 $(M, M')$이고 결론이 $(\lambda M, \lambda M')$인 규칙
- 전제가 $(M, M')$, $(N, N')$이고 결론이 $((\lambda M)N, M'[N'])$인 규칙

원자 항 $a$마다 쌍 $(a, a)$를 모은 집합의, 이 규칙들에 대한 [[closure-under-operations|닫힘]]을 $\triangleright_\beta$로 쓴다. $M \triangleright_\beta M'$이면 $M$이 $M'$으로 **나란한 베타 축약**(parallel beta reduction) 한 번에 간다고 한다.

다음이 성립한다.

1. (되읽기) $a$가 원자 항이면 $a \triangleright_\beta P$인 것은 정확히 $P = a$일 때이다. $\lambda M \triangleright_\beta P$인 것은 정확히 $P = \lambda M'$이고 $M \triangleright_\beta M'$인 $M'$이 있을 때이다. $MN \triangleright_\beta P$인 것은 정확히 다음 가운데 적어도 하나가 성립할 때이다.
   - (i) $P = M'N'$이고 $M \triangleright_\beta M'$, $N \triangleright_\beta N'$인 $M'$, $N'$이 있다.
   - (ii) $M = \lambda L$이고 $P = L'[N']$이며 $L \triangleright_\beta L'$, $N \triangleright_\beta N'$인 $L$, $L'$, $N'$이 있다.
2. (아무것도 바꾸지 않기) 모든 항 $M$에서 $M \triangleright_\beta M$이다.
3. (한 걸음과 여러 걸음 사이) $M \to_\beta M'$이면 $M \triangleright_\beta M'$이고, $M \triangleright_\beta M'$이면 $M \twoheadrightarrow_\beta M'$이다. 따라서 $\triangleright_\beta$의 여러 걸음은 $\twoheadrightarrow_\beta$와 같은 관계이다.
4. (대입) $M \triangleright_\beta M'$이고 $\sigma$, $\sigma'$이 모든 $m \in \operatorname{FV}(M)$에서 $\sigma(m) \triangleright_\beta \sigma'(m)$인 대입이면
   $$\operatorname{sub}_\sigma(M) \triangleright_\beta \operatorname{sub}_{\sigma'}(M')$$
   이다. 특히 $M \triangleright_\beta M'$이고 $N \triangleright_\beta N'$이면 $M[N] \triangleright_\beta M'[N']$이고, 모든 변수 $x$에서 $M[N/x] \triangleright_\beta M'[N'/x]$이며, 모든 이름 바꾸기 $\xi$에서 $\operatorname{ren}_\xi(M) \triangleright_\beta \operatorname{ren}_\xi(M')$이다.
:::

:::english
Numbers, variables $v_n$, constants, atomic terms, lambda terms and their set $\Lambda$ are as in "lambda term"; $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$ and $M[N]$ are as in "renaming and simultaneous substitution"; $\operatorname{FV}$ is as in "free variables of a lambda term"; $M[N/x]$ is as in "named abstraction". $\to_\beta$, $\twoheadrightarrow_\beta$ and beta redexes are as in "beta reduction". $M$, $N$, $P$, $L$ are terms.

**Parallel beta reduction.** Consider all the following rules on $\Lambda \times \Lambda$, where $M$, $M'$, $N$, $N'$ range over all terms.
- the rules with premises $(M, M')$, $(N, N')$ and conclusion $(MN, M'N')$
- the rules with premise $(M, M')$ and conclusion $(\lambda M, \lambda M')$
- the rules with premises $(M, M')$, $(N, N')$ and conclusion $((\lambda M)N, M'[N'])$

The closure under these rules of the set of pairs $(a, a)$, one for each atomic term $a$, is written $\triangleright_\beta$. If $M \triangleright_\beta M'$, we say that $M$ goes to $M'$ in one **parallel beta reduction**.

The following hold.

1. (Reading back) If $a$ is an atomic term, then $a \triangleright_\beta P$ exactly when $P = a$. $\lambda M \triangleright_\beta P$ exactly when there is $M'$ with $P = \lambda M'$ and $M \triangleright_\beta M'$. $MN \triangleright_\beta P$ exactly when at least one of the following holds.
   - (i) There are $M'$, $N'$ with $P = M'N'$, $M \triangleright_\beta M'$ and $N \triangleright_\beta N'$.
   - (ii) There are $L$, $L'$, $N'$ with $M = \lambda L$, $P = L'[N']$, $L \triangleright_\beta L'$ and $N \triangleright_\beta N'$.
2. (Changing nothing) $M \triangleright_\beta M$ for every term $M$.
3. (Between one step and several steps) If $M \to_\beta M'$, then $M \triangleright_\beta M'$, and if $M \triangleright_\beta M'$, then $M \twoheadrightarrow_\beta M'$. Hence the several-step relation of $\triangleright_\beta$ is the same relation as $\twoheadrightarrow_\beta$.
4. (Substitution) If $M \triangleright_\beta M'$ and $\sigma$, $\sigma'$ are substitutions with $\sigma(m) \triangleright_\beta \sigma'(m)$ for all $m \in \operatorname{FV}(M)$, then
   $$\operatorname{sub}_\sigma(M) \triangleright_\beta \operatorname{sub}_{\sigma'}(M').$$
   In particular, if $M \triangleright_\beta M'$ and $N \triangleright_\beta N'$, then $M[N] \triangleright_\beta M'[N']$, $M[N/x] \triangleright_\beta M'[N'/x]$ for every variable $x$, and $\operatorname{ren}_\xi(M) \triangleright_\beta \operatorname{ren}_\xi(M')$ for every renaming $\xi$.
:::

## 직관

베타 축약의 한 걸음은 한 곳만 바꿉니다. 그래서 $M[N]$ 안에 $N$이 두 번 들어 있으면, $N$을 한 걸음 줄이는 일이 두 걸음이 됩니다. 걸음의 수가 맞지 않아 다이아몬드 성질이 깨집니다.

해결책은 여러 곳을 동시에 바꾸는 것을 한 번으로 치는 것입니다. 종이 위의 항에서 바꾸고 싶은 $(\lambda M)N$들에 모두 동그라미를 친 다음, 동그라미 친 곳을 한꺼번에 바꾼다고 생각하면 됩니다. 하나도 치지 않으면 항이 그대로이고((2)), 하나만 치면 보통의 한 걸음입니다((3)). $N$이 두 번 들어 있어도 두 곳에 같은 동그라미를 치면 한 번에 끝납니다. (4)가 바로 이 말입니다.

동그라미는 처음 항에 보이는 곳에만 칠 수 있습니다. 바꾼 결과에서 새로 생긴 $(\lambda M)N$은 다음번에 바꾸어야 합니다. 그래서 나란한 축약은 여러 걸음 전체와는 다르고, 두 번 한 것을 한 번으로 줄일 수 없는 때가 있습니다.

## 성질의 증명

:::idea
닫힘의 원소는 마지막에 쓴 규칙으로 되읽을 수 있습니다. 나머지는 항의 길이에 대한 귀납법입니다. (4)에서 맨 바깥을 바꾼 경우에는 대입이 $M'[N']$ 안으로 들어가는 식, 곧 대입의 합성 (6)을 씁니다.
:::

:::hint
(4)를 한 번에 증명하려 하면 추상화에서 $\sigma{\uparrow}(m) \triangleright_\beta \sigma'{\uparrow}(m)$이 필요하고, 이것은 $\operatorname{ren}_{\mathsf{s}}$에 대한 (4)입니다. 이름 바꾸기의 경우를 먼저 보이세요.
:::

:::hint
귀납법은 $M$의 길이로 하세요. $(\lambda L)N$에서 필요한 것은 $\lambda L$이 아니라 그 안의 $L$에 대한 가정입니다.
:::

:::proof
람다 항의 진술을 "항의 (2)", [[composition-of-substitutions|대입의 합성]]의 진술을 "합성의 (6)", 베타 축약의 진술을 "베타의 (2)"처럼 인용한다. 길이에 대한 귀납법은 [[strong-induction|강한 귀납법]]이고, 항의 (4)에 의해 $M$과 $N$은 $MN$보다, $M$은 $\lambda M$보다 짧다.

**(1)** 오른쪽이 성립하면 왼쪽이 성립하는 것은 닫혀 있다는 것의 뜻이다. 거꾸로 $Q \triangleright_\beta P$이면 닫힌 가장 작은 부분집합의 (5)에 의해 $(Q, P)$는 원자 항의 쌍 $(a, a)$이거나, 전제가 $\triangleright_\beta$에 드는 규칙의 결론이다. $Q$는 차례로 원자 항, 적용, 추상화, 적용이므로 항의 (2)에 의해 $Q$의 꼴에 따라 경우가 갈리고 성분도 정해진다.

**(2)** $M$에 대한 귀납법(항의 (1))이다. 원자 항이면 정의이고, 적용과 추상화는 처음 두 규칙이다.

**(3)** (2)에 의해 $\triangleright_\beta$는 적용과 추상화에 맞는다. 예를 들어 $M \triangleright_\beta M'$이면 $N \triangleright_\beta N$이므로 $MN \triangleright_\beta M'N$이다. 또 $M \triangleright_\beta M$, $N \triangleright_\beta N$이므로 $(\lambda M)N \triangleright_\beta M[N]$이다. $\to_\beta$는 이런 관계 가운데 가장 작으므로 $\triangleright_\beta$에 포함된다.

$\twoheadrightarrow_\beta$가 쌍 $(a, a)$를 포함하고 규칙에 대해 닫혀 있는 것을 보이면 $\triangleright_\beta$를 포함한다. 처음 두 규칙은 베타의 (2)이다. 셋째 규칙은 $M \twoheadrightarrow_\beta M'$이고 $N \twoheadrightarrow_\beta N'$일 때 베타의 (2)에 의해
$$
(\lambda M)N \twoheadrightarrow_\beta (\lambda M')N' \to_\beta M'[N']
$$
이다. 마지막 문장은 [[confluence-of-a-relation|합류하는 관계]]의 (7)이다.

**(4)** 먼저 $\operatorname{ren}_\xi(M) \triangleright_\beta \operatorname{ren}_\xi(M')$을 모든 $\xi$와 $M'$에 대한 주장으로 두고 $M$의 길이에 대한 귀납법으로 보인다. (1)로 경우를 나눈다. $M$이 원자 항이면 $M' = M$이고 (2)이다. $M = \lambda L$, $M' = \lambda L'$이면 $\xi{\uparrow}$에 대한 귀납 가정을 쓴다. $M = AB$, $M' = A'B'$이면 귀납 가정과 첫 규칙이다. $M = (\lambda L)B$, $M' = L'[B']$이면 귀납 가정, 셋째 규칙, 합성의 (6)에 의해
$$
\begin{aligned}
&\operatorname{ren}_\xi((\lambda L)B) \\
&\quad = (\lambda \operatorname{ren}_{\xi{\uparrow}}(L)) \operatorname{ren}_\xi(B) \\
&\quad \triangleright_\beta \operatorname{ren}_{\xi{\uparrow}}(L')[\operatorname{ren}_\xi(B')] \\
&\quad = \operatorname{ren}_\xi(L'[B'])
\end{aligned}
$$
이다.

이제 대입의 경우를 모든 $\sigma$, $\sigma'$, $M'$에 대한 주장으로 두고 다시 $M$의 길이에 대한 귀납법을 쓴다. $M = v_m$이면 $M' = v_m$이고 가정이다. $M$이 상수이면 (2)이다. $M = AB$이고 (1)의 (i)이면 $\operatorname{FV}(A)$와 $\operatorname{FV}(B)$가 $\operatorname{FV}(M)$에 포함되므로 귀납 가정과 첫 규칙이다.

남은 두 경우 $M = \lambda L$과 $M = (\lambda L)B$에서는 $m \in \operatorname{FV}(L)$일 때 $\sigma{\uparrow}(m) \triangleright_\beta \sigma'{\uparrow}(m)$인 것이 필요하다. $m = 0$이면 양변이 $v_0$이다. $m = j + 1$이면 $j \in \operatorname{FV}(\lambda L) \subseteq \operatorname{FV}(M)$이므로 $\sigma(j) \triangleright_\beta \sigma'(j)$이고, 이름 바꾸기의 경우를 $\mathsf{s}$에 쓰면 $\operatorname{ren}_{\mathsf{s}}(\sigma(j)) \triangleright_\beta \operatorname{ren}_{\mathsf{s}}(\sigma'(j))$이다. 따라서 $L \triangleright_\beta L'$이면 귀납 가정에 의해
$$\operatorname{sub}_{\sigma{\uparrow}}(L) \triangleright_\beta \operatorname{sub}_{\sigma'{\uparrow}}(L')$$
이다. $M = \lambda L$, $M' = \lambda L'$이면 둘째 규칙으로 끝난다. $M = (\lambda L)B$, $M' = L'[B']$이면 $\operatorname{sub}_\sigma(B) \triangleright_\beta \operatorname{sub}_{\sigma'}(B')$이고, 셋째 규칙과 합성의 (6)에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma((\lambda L)B) \\
&\quad = (\lambda \operatorname{sub}_{\sigma{\uparrow}}(L)) \operatorname{sub}_\sigma(B) \\
&\quad \triangleright_\beta \operatorname{sub}_{\sigma'{\uparrow}}(L')[\operatorname{sub}_{\sigma'}(B')] \\
&\quad = \operatorname{sub}_{\sigma'}(L'[B'])
\end{aligned}
$$
이다.

$M[N]$은 대입 $N \cdot v$를, $M[N/x]$는 $x$의 자리만 $N$으로 바꾼 대입을 한 것이고, $N$과 $N'$으로 만든 두 대입의 값은 한 자리에서 $N$과 $N'$, 나머지에서 같은 변수이므로 (2)에 의해 가정이 성립한다.
:::

## 예시와 반례

:::example[두 곳을 한 번에 바꾸기]
$\mathsf{I} = \lambda v_0$으로 $M = (\mathsf{I}v_1)(\mathsf{I}v_2)$를 만듭니다. $M \triangleright_\beta P$인 $P$는 정확히 넷으로, $M$, $v_1(\mathsf{I}v_2)$, $(\mathsf{I}v_1)v_2$, $v_1v_2$입니다. 마지막 것은 $\to_\beta$로는 두 걸음입니다.
:::

:::example[안과 밖을 한 번에 바꾸기]
$M = (\lambda(v_0v_0))(\mathsf{I}v_3)$에서 몸통은 그대로 두고 인수를 $\mathsf{I}v_3 \triangleright_\beta v_3$으로 줄이면서 맨 바깥도 바꾸면 $M \triangleright_\beta (v_0v_0)[v_3] = v_3v_3$입니다. 인수를 그대로 두면 $M \triangleright_\beta (\mathsf{I}v_3)(\mathsf{I}v_3)$입니다. 둘은 다시 $(\mathsf{I}v_3)(\mathsf{I}v_3) \triangleright_\beta v_3v_3$으로 이어집니다.
:::

:::counterexample[두 번에 갈 수 있지만 한 번에는 갈 수 없는 항]
$M = (\lambda(v_0v_1))\mathsf{I}$이면 $M \triangleright_\beta (v_0v_1)[\mathsf{I}] = \mathsf{I}v_0$이고 $\mathsf{I}v_0 \triangleright_\beta v_0$입니다. 그러나 $v_0v_1$과 $\mathsf{I}$에서는 자기 자신으로만 가므로 (1)에 의해 $M$에서 한 번에 가는 곳은 $M$과 $\mathsf{I}v_0$뿐입니다. $\mathsf{I}v_0$은 처음에 없던 레덱스입니다. 따라서 $\triangleright_\beta$는 추이적이지 않습니다.
:::

## 확인 질문

:::check[$M \triangleright_\beta M'$이고 $M \ne M'$이면 $M \to_\beta M'$인가?]
아닙니다. 두 곳을 함께 바꾸었을 수 있습니다. $(\mathsf{I}v_1)(\mathsf{I}v_2) \triangleright_\beta v_1v_2$이지만 $\to_\beta$ 한 걸음으로는 두 레덱스 가운데 하나가 남습니다.
:::

:::check[나가는 $\to_\beta$ 걸음이 없는 항 $M$에서 $M \triangleright_\beta P$이면 $P$는 무엇인가?]
$P = M$입니다. (3)에 의해 $M \twoheadrightarrow_\beta P$인데 나가는 걸음이 없으므로 길이 $0$인 열뿐입니다.
:::
