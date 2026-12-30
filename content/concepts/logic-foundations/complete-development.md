---
title: 한꺼번에 줄이기
title_en: Complete Development
aliases: [모두 줄인 항, 나란한 베타 축약의 다이아몬드 성질, complete development, triangle property]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 람다 항에 처음부터 있던 베타 레덱스를 모두 한꺼번에 바꾼 항을 항 위의 재귀로 정한다. 나란한 베타 축약으로 간 항은 어떤 것이든 다시 한 번의 나란한 축약으로 이 항에 간다. 그래서 나란한 베타 축약은 다이아몬드 성질을 갖는다.
requires: [parallel-beta-reduction, beta-reduction, confluence-of-a-relation, lambda-term, renaming-and-simultaneous-substitution, strong-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "4.4절, M* 의 정의, p.35, Lemma 4.8, p.35–36, Lemma 4.9, p.36, Exercise 15, p.37"
    checked: original
    note: "출처의 M* 와 두 보조정리는 베타와 에타를 함께 다룬다. 이 항목은 베타만 다루어 에타 레덱스의 경우가 없다. 크기에 대한 귀납법으로 증명하는 것은 같다. (3)의 M ▷ M* 는 출처의 연습문제 15 이다."
  - ref: plfa
    loc: "Confluence 장, Parallel reduction satisfies the diamond property 절, src/plfa/part2/Confluence.lagda.md:443, 450, 503"
    checked: original
    note: "출처의 _⁺ 가 이 항목의 M* 이고, (1)은 par-triangle, (2)는 par-diamond 이다. 출처는 나란한 축약의 유도에 대한 귀납법으로 증명한다."
  - ref: open-logic-project-text
    loc: "Parallel β-reduction 절, complete development 의 Definition, Lemma lem:cont, Theorem thm:cr, content/lambda-calculus/church-rosser/parallel-beta-reduction.tex:51–67, 106–149"
    checked: original
    note: "lem:cont 가 (1), thm:cr 이 (2)이다. 출처는 lem:cont 를 나란한 축약의 유도에 대한 귀납법으로 증명하고 일부를 연습문제로 둔다. 예시 '왼쪽이 적용일 때' 는 출처의 (λf.fx)(λy.y) 의 예(63–67행)처럼 줄인 뒤에 새 레덱스가 남는 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관과 반례의 제목, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[lambda-term|람다 항]]과 그 집합 $\Lambda$, 원자 항은 람다 항 항목의 것이고, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\twoheadrightarrow_\beta$는 [[beta-reduction|베타 축약]]의 것, $\triangleright_\beta$는 [[parallel-beta-reduction|나란한 베타 축약]]의 것이다. 다이아몬드 성질은 [[confluence-of-a-relation|합류하는 관계]]의 것이다.

**모두 줄인 항.** $\Lambda$에서 $\Lambda$로의 함수로서, $M$에서의 값을 $M^*$로 쓸 때 다음을 만족하는 것이 정확히 하나 있다. $a$는 원자 항이고 $L$, $M$, $N$은 항이다.
$$
\begin{gathered}
a^* = a, \quad (\lambda M)^* = \lambda M^*, \\
((\lambda L)N)^* = L^*[N^*], \\
(MN)^* = M^*N^*
\end{gathered}
$$
마지막 등식은 $M$이 추상화가 아닐 때의 것이다. $M^*$를 $M$을 **한꺼번에 줄인 항**(complete development)이라 한다.

다음이 성립한다.

1. $M \triangleright_\beta N$이면 $N \triangleright_\beta M^*$이다.
2. $\triangleright_\beta$는 다이아몬드 성질을 갖는다. 곧 $M \triangleright_\beta N$이고 $M \triangleright_\beta P$이면 $N \triangleright_\beta M^*$이고 $P \triangleright_\beta M^*$이다.
3. $M \triangleright_\beta M^*$이고 $M \twoheadrightarrow_\beta M^*$이다. $M \triangleright_\beta N$이면 $M^* \triangleright_\beta N^*$이다.
:::

:::english
Lambda terms, their set $\Lambda$ and atomic terms are as in "lambda term"; $M[N]$ is as in "renaming and simultaneous substitution"; $\twoheadrightarrow_\beta$ is as in "beta reduction"; $\triangleright_\beta$ is as in "parallel beta reduction". The diamond property is as in "confluent relation".

**The term with everything reduced.** There is exactly one function from $\Lambda$ to $\Lambda$ which, when its value at $M$ is written $M^*$, satisfies the following, where $a$ is an atomic term and $L$, $M$, $N$ are terms.
$$
\begin{gathered}
a^* = a, \quad (\lambda M)^* = \lambda M^*, \\
((\lambda L)N)^* = L^*[N^*], \\
(MN)^* = M^*N^*
\end{gathered}
$$
The last equation is for $M$ not an abstraction. $M^*$ is called the **complete development** of $M$.

The following hold.

1. If $M \triangleright_\beta N$, then $N \triangleright_\beta M^*$.
2. $\triangleright_\beta$ has the diamond property. That is, if $M \triangleright_\beta N$ and $M \triangleright_\beta P$, then $N \triangleright_\beta M^*$ and $P \triangleright_\beta M^*$.
3. $M \triangleright_\beta M^*$ and $M \twoheadrightarrow_\beta M^*$. If $M \triangleright_\beta N$, then $M^* \triangleright_\beta N^*$.
:::

## 직관

나란한 축약은 동그라미 친 레덱스를 한꺼번에 바꾸는 일입니다. 두 사람이 같은 항에 서로 다르게 동그라미를 쳤다면 결과가 다릅니다. 어떻게 다시 만날까요? 가장 간단한 방법은 두 사람이 만날 곳을 미리 정해 두는 것입니다. 처음 항의 모든 레덱스에 동그라미를 친 결과 $M^*$가 그 자리입니다.

누가 몇 개만 바꾸고 멈추었든, 남은 것을 마저 바꾸면 $M^*$에 닿습니다. (1)이 이 말입니다. 만나는 곳이 $N$과 $P$에 따라 달라지지 않고 $M$만으로 정해지므로, 두 길을 하나씩 견주는 경우 나누기가 없습니다. 갈림길의 두 갈래를 비교하는 대신 한 갈래만 보면 됩니다.

$M^*$는 더 줄일 곳이 없는 항이라는 뜻이 아닙니다. 처음에 있던 레덱스만 바꾸므로 새로 생긴 레덱스는 남습니다.

## 증명

:::idea
(1)을 $M$의 길이에 대한 귀납법으로 보입니다. 나란한 축약을 되읽으면 $M$의 꼴마다 경우가 하나나 둘이고, 맨 바깥의 레덱스를 바꾸지 않은 경우에는 지금 바꾸면 됩니다.
:::

:::hint
$M = (\lambda L)B$이고 $N = A'B'$인 경우가 핵심입니다. $\lambda L \triangleright_\beta A'$을 되읽으면 $A'$은 어떤 꼴일까요?
:::

:::hint
맨 바깥을 이미 바꾸어 $N = L'[B']$이라면 나란한 베타 축약의 (4)가 $L'[B'] \triangleright_\beta L^*[B^*]$를 줍니다.
:::

:::proof
람다 항의 진술을 "항의 (3)", 나란한 베타 축약의 진술을 "나란한 축약의 (1)"처럼 인용한다.

**$M^*$가 하나 있다.** 항의 (3)을 $Y = \Lambda$에 쓴다. 원자 항에서는 자기 자신, 추상화에서는 $G'(M, Q) = \lambda Q$로 둔다. 적용에서는 $G((M, Q), (N, R))$을, $M$이 추상화이고 $Q = \lambda Q'$이면 $Q'[R]$로, 나머지 경우에는 $QR$로 둔다. 항의 (2)에 의해 $Q'$이 하나이므로 $G$는 함수이다. 이렇게 얻은 함수에서 $M = \lambda L$의 값은 $\lambda L^*$이므로 $(\lambda L)N$의 값은 $L^*[N^*]$이고, 나머지 등식도 성립한다. 거꾸로 등식들을 만족하는 함수는 항의 (3)의 조건을 만족하므로 하나뿐이다.

**(1)** 모든 $N$에 대한 주장으로 두고 $M$의 길이에 대한 [[strong-induction|강한 귀납법]]을 쓴다. 항의 (4)에 의해 적용과 추상화의 성분은 전체보다 짧다. $M \triangleright_\beta N$을 나란한 축약의 (1)로 되읽는다.
- $M$이 원자 항이면 $N = M = M^*$이고 나란한 축약의 (2)이다.
- $M = \lambda L$이면 $N = \lambda L'$, $L \triangleright_\beta L'$이다. 귀납 가정에 의해 $L' \triangleright_\beta L^*$이므로 $\lambda L' \triangleright_\beta \lambda L^* = M^*$이다.
- $M = AB$이고 $A$가 추상화가 아니면 $N = A'B'$, $A \triangleright_\beta A'$, $B \triangleright_\beta B'$이다. 귀납 가정에 의해 $A'B' \triangleright_\beta A^*B^* = M^*$이다.
- $M = (\lambda L)B$이고 $N = A'B'$, $\lambda L \triangleright_\beta A'$, $B \triangleright_\beta B'$이라 하자. 되읽으면 $A' = \lambda L'$이고 $L \triangleright_\beta L'$이다. $L$과 $B$는 $M$보다 짧으므로 귀납 가정에 의해 $L' \triangleright_\beta L^*$이고 $B' \triangleright_\beta B^*$이다. 나란한 축약의 셋째 규칙에 의해 $N = (\lambda L')B' \triangleright_\beta L^*[B^*] = M^*$이다.
- $M = (\lambda L)B$이고 $N = L'[B']$, $L \triangleright_\beta L'$, $B \triangleright_\beta B'$이라 하자. 귀납 가정에 의해 $L' \triangleright_\beta L^*$이고 $B' \triangleright_\beta B^*$이므로 나란한 축약의 (4)에 의해 $L'[B'] \triangleright_\beta L^*[B^*] = M^*$이다.

**(2)** (1)을 $N$과 $P$에 쓴 것이다.

**(3)** $M \triangleright_\beta M$이므로 (1)에 의해 $M \triangleright_\beta M^*$이고, 나란한 축약의 (3)에 의해 $M \twoheadrightarrow_\beta M^*$이다. $M \triangleright_\beta N$이면 (1)에 의해 $N \triangleright_\beta M^*$이고, 이것에 (1)을 다시 쓰면 $M^* \triangleright_\beta N^*$이다.
:::

## 예시와 반례

:::example[한꺼번에 줄인 항의 계산]
$\mathsf{I} = \lambda v_0$이고 $M = (\lambda(v_0v_0))(\mathsf{I}v_3)$이라 합시다. $(v_0v_0)^* = v_0v_0$이고 $(\mathsf{I}v_3)^* = v_0[v_3] = v_3$이므로 $M^* = (v_0v_0)[v_3] = v_3v_3$입니다. $M$에서 바깥만 바꾼 $(\mathsf{I}v_3)(\mathsf{I}v_3)$과 안쪽만 바꾼 $(\lambda(v_0v_0))v_3$은 모두 한 번에 $v_3v_3$으로 갑니다.
:::

:::example[왼쪽이 적용일 때]
$M = \mathsf{I}\mathsf{I}v_0 = (\mathsf{I}\mathsf{I})v_0$에서 왼쪽 $\mathsf{I}\mathsf{I}$는 적용이지 추상화가 아닙니다. 그래서 $M^* = (\mathsf{I}\mathsf{I})^*v_0 = \mathsf{I}v_0$이고, 여기서 새로 생긴 레덱스는 남습니다. 한 번 더 하면 $M^{**} = v_0$입니다.
:::

:::counterexample[한꺼번에 줄인 항이 자기 자신이어도 레덱스가 있을 수 있다]
$\boldsymbol{\Omega} = (\lambda(v_0v_0))(\lambda(v_0v_0))$이면 $\boldsymbol{\Omega}^* = (v_0v_0)[\lambda(v_0v_0)] = \boldsymbol{\Omega}$입니다. 레덱스를 바꾸었는데 같은 항이 나온 것입니다. $M^* = M$이라고 해서 $M$에서 나가는 걸음이 없다고 말할 수 없습니다.
:::

## 확인 질문

:::check[$M$에서 나가는 $\to_\beta$ 걸음이 없으면 $M^*$는 무엇인가?]
$M$입니다. (3)에 의해 $M \twoheadrightarrow_\beta M^*$인데 나가는 걸음이 없으므로 $M^* = M$입니다.
:::

:::check[(1)을 써서 $\to_\beta$ 자신이 다이아몬드 성질을 갖는다고 말할 수 있는가?]
없습니다. $M \to_\beta N$이면 $N \triangleright_\beta M^*$이지만, 이 한 번이 $\to_\beta$로는 $0$걸음일 수도 여러 걸음일 수도 있습니다. $M = (\lambda v_1)(\mathsf{I}v_3)$의 바깥을 바꾼 $v_0$에서는 나가는 $\to_\beta$ 걸음이 없습니다.
:::
