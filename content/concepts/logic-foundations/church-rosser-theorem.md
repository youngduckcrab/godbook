---
title: 처치–로서 정리
title_en: Church–Rosser Theorem
aliases: [베타 축약의 합류, 베타 축약의 처치–로서 정리, 람다 계산의 무모순성, Church–Rosser theorem, confluence of beta reduction, consistency of the lambda calculus]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 베타 축약은 합류한다. 그래서 베타 동치인 두 람다 항은 공통으로 가는 항을 갖고, 더 줄일 수 없는 항은 베타 동치인 항들 가운데 많아야 하나이다. 여기에서 베타 동치가 모든 항을 하나로 묶지 않는다는 것과, 머리가 원자 항인 항이나 추상화끼리의 베타 동치를 성분에서 읽는 방법을 얻는다.
requires: [complete-development, parallel-beta-reduction, beta-reduction, confluence-of-a-relation, lambda-term, named-abstraction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "4.2절 Statement of the Church-Rosser Theorem, and some consequences, 정리와 Corollary 4.1–4.3, p.28–29; 4.4절 끝의 증명, p.36"
    checked: original
    note: "출처는 베타 축약과 베타–에타 축약에 대해 함께 적고 증명은 베타–에타의 경우에 하며, 베타의 경우는 연습문제 17(p.37)로 둔다. (1)은 Corollary 4.1, (2)는 Corollary 4.2 와 4.3 의 베타 부분이다."
  - ref: plfa
    loc: "Confluence 장, Proof of confluence for parallel reduction 절(strip, par-confluence), src/plfa/part2/Confluence.lagda.md:522–598; Proof of confluence for reduction 절(confluence), 599–620"
    checked: original
    note: "출처도 나란한 축약의 다이아몬드 성질에서 띠를 거쳐 합류를 얻는다."
  - ref: open-logic-project-text
    loc: "β-reduction 절, content/lambda-calculus/church-rosser/beta-reduction.tex:13–76; The Church–Rosser Property 절, content/lambda-calculus/introduction/church-rosser.tex:12–38"
    checked: original
    note: "첫째 절은 나란한 축약의 다이아몬드 성질을 추이적 닫힘으로 옮겨 합류를 증명한다. 둘째 절은 합류를 증명 없이 적고 정규형이 하나뿐이라는 것을 끌어내며, 공통의 항으로 가는 것을 베타 동치의 정의로 삼는다. (1)이 그 정의와 이 사이트의 정의가 같다는 것이다."
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/FullBetaConfluence.lean:116, reflTransGen_parallel_fullBeta; :147, parallel_diamond; :215, confluent_fullBeta"
    checked: original
    note: "confluent_fullBeta 가 본문의 첫 문장과 같은 진술이다. 나란한 축약의 다이아몬드 성질을 거치는 것은 같다. 출처는 자유 변수에만 이름을 쓰는 항에서 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관과 반례의 제목, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
변수 $v_n$, 원자 항, [[lambda-term|람다 항]]은 람다 항 항목의 것이고, $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, 합류와 정규형은 [[confluence-of-a-relation|합류하는 관계]]의 것, $\lambda x.M$, $\mathsf{I}$, $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. $M$, $N$, $P$와 첨자를 붙인 것은 항이고 $k$, $l$은 수이다.

$\to_\beta$는 합류한다. 곧 $M \twoheadrightarrow_\beta N$이고 $M \twoheadrightarrow_\beta P$이면 $N \twoheadrightarrow_\beta Q$이고 $P \twoheadrightarrow_\beta Q$인 항 $Q$가 있다.

따라서 다음이 성립한다.

1. (공통으로 가는 항) $M =_\beta N$인 것은 정확히 $M \twoheadrightarrow_\beta Q$이고 $N \twoheadrightarrow_\beta Q$인 항 $Q$가 있을 때이다.
2. (정규형의 유일성) $N$이 $\to_\beta$에 대한 정규형이고 $M =_\beta N$이면 $M \twoheadrightarrow_\beta N$이다. $\to_\beta$에 대한 정규형 $M$, $N$이 $M =_\beta N$이면 $M = N$이다. 특히 항이 갖는 정규형은 많아야 하나이다.
3. (모두 같지는 않다) $\mathsf{K}$와 $\mathsf{I}$는 베타 동치가 아니다. $n \ne m$이면 $v_n$과 $v_m$은 베타 동치가 아니다.
4. (추상화끼리) $\lambda M =_\beta \lambda N$인 것은 정확히 $M =_\beta N$일 때이다. 변수 $x$에서 $\lambda x.M =_\beta \lambda x.N$인 것은 정확히 $M =_\beta N$일 때이다.
5. (원자 항이 머리일 때) $a$, $b$가 원자 항이라 하자. $aM_1 \cdots M_k =_\beta bN_1 \cdots N_l$인 것은 정확히 $a = b$이고 $k = l$이며 $1 \le i \le k$인 모든 $i$에서 $M_i =_\beta N_i$일 때이다.
6. (추상화와 원자 항이 머리인 항) $a$가 원자 항이면 $\lambda M$과 $aN_1 \cdots N_k$는 베타 동치가 아니다.
:::

:::english
Variables $v_n$, atomic terms and lambda terms are as in "lambda term"; $\to_\beta$, $\twoheadrightarrow_\beta$ and $=_\beta$ are as in "beta reduction"; confluence and normal forms are as in "confluent relation"; $\lambda x.M$, $\mathsf{I}$ and $\mathsf{K}$ are as in "named abstraction". $M$, $N$, $P$, with or without subscripts, are terms, and $k$, $l$ are numbers.

$\to_\beta$ is confluent. That is, if $M \twoheadrightarrow_\beta N$ and $M \twoheadrightarrow_\beta P$, then there is a term $Q$ with $N \twoheadrightarrow_\beta Q$ and $P \twoheadrightarrow_\beta Q$.

Hence the following hold.

1. (A common reduct) $M =_\beta N$ exactly when there is a term $Q$ with $M \twoheadrightarrow_\beta Q$ and $N \twoheadrightarrow_\beta Q$.
2. (Uniqueness of normal forms) If $N$ is a normal form for $\to_\beta$ and $M =_\beta N$, then $M \twoheadrightarrow_\beta N$. If $M$ and $N$ are normal forms for $\to_\beta$ with $M =_\beta N$, then $M = N$. In particular a term has at most one normal form.
3. (Not everything is equal) $\mathsf{K}$ and $\mathsf{I}$ are not beta equivalent. If $n \ne m$, then $v_n$ and $v_m$ are not beta equivalent.
4. (Two abstractions) $\lambda M =_\beta \lambda N$ exactly when $M =_\beta N$. For a variable $x$, $\lambda x.M =_\beta \lambda x.N$ exactly when $M =_\beta N$.
5. (Atomic heads) Let $a$, $b$ be atomic terms. Then $aM_1 \cdots M_k =_\beta bN_1 \cdots N_l$ exactly when $a = b$, $k = l$ and $M_i =_\beta N_i$ for all $i$ with $1 \le i \le k$.
6. (An abstraction and a term with an atomic head) If $a$ is an atomic term, then $\lambda M$ and $aN_1 \cdots N_k$ are not beta equivalent.
:::

## 직관

같은 항을 두 사람이 서로 다른 순서로 줄여 다른 항에 이르렀다고 합시다. 처치–로서 정리는 두 사람이 계속 줄여서 같은 항에 닿을 수 있다고 보장합니다. 어느 한 사람이 더 줄일 수 없는 항에 닿았다면 그 항이 바로 만나는 곳입니다. 그러니 계산의 답은 순서에 따라 달라지지 않습니다.

이 정리는 "같지 않다"를 증명하는 도구이기도 합니다. $M =_\beta N$은 앞뒤로 오가는 열이 있다는 뜻이어서, 그런 열이 없다는 것을 바로 보이기는 어렵습니다. 줄였다 늘렸다 하며 얼마든지 돌아갈 수 있기 때문입니다. 정리를 쓰면 두 항이 앞으로만 가서 만나는지를 보면 됩니다. $v_0$과 $v_1$은 앞으로 갈 곳이 없고 서로 다르니 만나지 않습니다.

(4)–(6)은 겉모양이 바뀌지 않는 항에서는 베타 동치가 성분의 베타 동치로 갈라진다는 것입니다. 머리가 변수인 항은 아무리 줄여도 머리가 그 변수이고 인수의 개수도 그대로입니다.

증명은 이미 준비되어 있습니다. 한 걸음으로는 다이아몬드 성질이 없지만, 나란한 축약은 다이아몬드 성질이 있고 여러 걸음의 관계가 같습니다.

## 증명

:::idea
나란한 베타 축약은 $\to_\beta$와 $\twoheadrightarrow_\beta$ 사이에 끼어 있고 다이아몬드 성질을 갖습니다. 합류하는 관계의 (7)이 바로 이 상황의 진술입니다.
:::

:::hint
(4)–(6)은 (1)로 공통으로 가는 항 $Q$를 잡고, $Q$의 꼴을 양쪽에서 읽으세요. 베타 축약의 (3)이 꼴을 말해 줍니다.
:::

:::proof
베타 축약의 진술을 "베타의 (3)", 합류하는 관계의 진술을 "관계의 (7)"처럼 인용한다.

**합류.** [[parallel-beta-reduction|나란한 베타 축약]]의 (3)에 의해 $M \to_\beta M'$이면 $M \triangleright_\beta M'$이고, $M \triangleright_\beta M'$이면 $M \twoheadrightarrow_\beta M'$이다. [[complete-development|한꺼번에 줄이기]]의 (2)에 의해 $\triangleright_\beta$는 다이아몬드 성질을 갖는다. 관계의 (7)에 의해 $\to_\beta$는 합류한다.

**(1)** 관계의 (9)이다.

**(2)** 관계의 (10)이다.

**(3)** $\mathsf{K} = \lambda\lambda v_1$과 $\mathsf{I} = \lambda v_0$은 베타의 (1)에 의해 나가는 걸음이 없는 서로 다른 항이다. $v_n$과 $v_m$도 그렇다. (2)에 의해 베타 동치가 아니다.

**(4)** $M =_\beta N$이면 베타의 (2)에 의해 $\lambda M =_\beta \lambda N$이다. 거꾸로 $\lambda M =_\beta \lambda N$이면 (1)에 의해 공통으로 가는 항 $Q$가 있고, 베타의 (3)에 의해 $Q = \lambda M' = \lambda N'$, $M \twoheadrightarrow_\beta M'$, $N \twoheadrightarrow_\beta N'$이다. $M' = N'$이므로 $M =_\beta N$이다. 둘째 문장에서 한쪽은 베타의 (8)이다. 거꾸로 $\lambda x.M =_\beta \lambda x.N$이면 베타의 (2)에 의해 $(\lambda x.M)x =_\beta (\lambda x.N)x$이고, 베타의 (8)에 의해 왼쪽은 $M[x/x] = M$과, 오른쪽은 $N[x/x] = N$과 베타 동치이다. $x$ 자리에 $x$를 넣는 대입은 $v$이기 때문이다.

**(5)** 오른쪽이 성립하면 베타의 (2)를 $k$번 쓴다. 거꾸로 왼쪽이 성립하면 (1)의 $Q$를 잡는다. 베타의 (3)에 의해
$$
\begin{aligned}
Q &= aM_1' \cdots M_k' \\
&= bN_1' \cdots N_l'
\end{aligned}
$$
이고 $M_i \twoheadrightarrow_\beta M_i'$, $N_i \twoheadrightarrow_\beta N_i'$이다. 원자 항은 적용이 아니므로 람다 항의 (7)에 의해 머리와 인수가 하나로 정해져 $a = b$, $k = l$, $M_i' = N_i'$이다. 따라서 $M_i =_\beta N_i$이다.

**(6)** 베타 동치라면 (1)의 $Q$는 베타의 (3)에 의해 추상화이면서 $aN_1' \cdots N_k'$ 꼴이다. 뒤의 것은 $k = 0$이면 원자 항, $k \ge 1$이면 적용이므로 람다 항의 (2)에 어긋난다.
:::

## 예시와 반례

:::example[베타 동치인지 정규형으로 판정하기]
$\mathsf{K}\mathsf{I} \to_\beta \lambda\mathsf{I} = \lambda\lambda v_0$이고 $\mathsf{K} = \lambda\lambda v_1$입니다. $\lambda\lambda v_0$과 $\lambda\lambda v_1$은 나가는 걸음이 없는 서로 다른 항이므로 $\mathsf{K}\mathsf{I}$와 $\mathsf{K}$는 베타 동치가 아닙니다.
:::

:::example[𝖪 와 𝖨 를 같다고 하면 생기는 일]
적용과 추상화에 맞고 베타 레덱스의 규칙을 포함하는 동치관계 $E$가 $\mathsf{K}$와 $\mathsf{I}$를 잇는다고 합시다. 그러면 모든 항 $M$에서 $\mathsf{K}\mathsf{I}M$과 $\mathsf{I}\mathsf{I}M$이 $E$로 이어집니다. 앞의 것은 $\mathsf{I}$로, 뒤의 것은 $M$으로 줄어드므로 모든 항이 $\mathsf{I}$와 이어집니다. (3)은 $=_\beta$에서는 이런 일이 없다고 말합니다.
:::

:::example[변수가 머리인 두 항]
$v_0(\mathsf{I}v_1)$과 $v_0v_1$은 (5)에 의해 베타 동치입니다. $v_0v_1$과 $v_0v_1v_1$은 인수의 개수가 $1$과 $2$로 달라서 베타 동치가 아닙니다. 이 판정에는 정규형을 구할 필요가 없습니다.
:::

:::counterexample[머리가 원자 항이 아니면 성분을 견줄 수 없다]
$\mathsf{I}$와 $\mathsf{K}\mathsf{I}$는 베타 동치가 아니지만 $\mathsf{K}v_0\mathsf{I} =_\beta v_0 =_\beta \mathsf{K}v_0(\mathsf{K}\mathsf{I})$입니다. 머리 $\mathsf{K}$는 추상화이고 뒤의 인수를 버립니다. (5)에서 $a$와 $b$가 원자 항이라는 조건을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$M =_\beta v_3$이면 $M \twoheadrightarrow_\beta v_3$인가?]
그렇습니다. $v_3$에서 나가는 걸음이 없으므로 (2)를 쓸 수 있습니다. 오른쪽이 정규형이 아니면 이런 결론을 얻을 수 없습니다. $v_3 =_\beta \mathsf{I}v_3$이지만 $v_3$에서 $\mathsf{I}v_3$으로 가지는 못합니다.
:::

:::check[두 항이 모두 정규형을 갖지 않으면 (1)로 베타 동치인지 언제나 판정할 수 있는가?]
(1)은 공통으로 가는 항이 있는지를 물을 뿐 그것을 찾는 방법을 주지 않습니다. 갈 수 있는 항이 유한 개라면 모두 적어 견줄 수 있습니다. 갈 수 있는 항이 끝없이 많으면 찾지 못했다는 것만으로는 없다고 말할 수 없습니다.
:::
