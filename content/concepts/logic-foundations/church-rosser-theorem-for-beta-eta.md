---
title: 베타–에타 축약의 처치–로서 정리
title_en: Church–Rosser Theorem for Beta-Eta Reduction
aliases: [베타–에타 축약의 합류, 에타 축약의 합류, Church–Rosser theorem for beta-eta reduction, confluence of beta-eta reduction]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 베타 축약과 에타 축약을 섞어 써도 합류한다. 에타 한 걸음과 베타 한 걸음으로 갈라진 두 항은 베타 많아야 한 걸음과 에타 여러 걸음으로 다시 만나고, 에타끼리는 한 걸음 이하로 만난다. 합류하는 두 관계가 교환하면 합집합도 합류한다는 사실로 둘을 합친다. 그래서 베타–에타 정규형도 많아야 하나이다.
requires: [eta-reduction, church-rosser-theorem, beta-reduction, beta-normal-form, confluence-of-a-relation, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "4.2절, 정리와 Corollary 4.1–4.4, p.28–29; 4.4절 Proof of the Church-Rosser Theorem, p.32–36"
    checked: original
    note: "(3)은 출처의 정리와 Corollary 4.1, (4)는 Corollary 4.2 와 4.3 의 베타–에타 부분이다. 출처는 베타와 에타를 함께 다루는 나란한 축약의 다이아몬드 성질로 증명하고, 이 항목은 베타의 합류, 에타의 합류, 둘의 교환을 따로 보여 합친다."
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/FullBetaEtaConfluence.lean:41, stronglyCommute_eta_beta, 99, confluent_beta_eta; FullEtaConfluence.lean:38, stronglyConfluent_eta"
    checked: original
    note: "(1)은 stronglyCommute_eta_beta, (3)은 confluent_beta_eta 와 같은 진술이고, (2)의 첫 문장은 stronglyConfluent_eta 의 증명이 보이는 것이며, 교환으로 합치는 길도 같다. 출처는 자유 변수에만 이름을 쓰는 항에서 증명한다."
  - ref: open-logic-project-text
    loc: "Parallel βη-reduction 절, content/lambda-calculus/church-rosser/parallel-beta-eta-reduction.tex:13–100; βη-reduction 절, Theorem thm:cr, content/lambda-calculus/church-rosser/beta-eta-reduction.tex:13–56"
    checked: original
    note: "출처는 베타와 에타를 함께 다루는 나란한 축약과 그것으로 한꺼번에 줄인 항을 정하고, 나란한 축약의 다이아몬드 성질에서 (3)의 첫 문장을 얻는다. 이 항목은 두 축약의 교환으로 증명한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관과 반례의 제목, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[lambda-term|람다 항]]은 람다 항 항목의 것이고, $\to_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, $\to_\eta$, $\twoheadrightarrow_\eta$, $\to_{\beta\eta}$, $\twoheadrightarrow_{\beta\eta}$, $=_{\beta\eta}$, 베타–에타 정규형은 [[eta-reduction|에타 축약]]의 것, $\to^{\le 1}$, 합류, 정규형은 [[confluence-of-a-relation|합류하는 관계]]의 것이다. $M$, $N$, $P$, $Q$는 항이다.

1. (에타와 베타) $M \to_\eta N$이고 $M \to_\beta P$이면 $N \to_\beta^{\le 1} Q$이고 $P \twoheadrightarrow_\eta Q$인 $Q$가 있다.
2. (에타와 에타) $M \to_\eta N$이고 $M \to_\eta P$이면 $N \to_\eta^{\le 1} Q$이고 $P \to_\eta^{\le 1} Q$인 $Q$가 있다. 따라서 $\to_\eta$는 합류한다.
3. (합류) $\to_{\beta\eta}$는 합류한다. 특히 $M =_{\beta\eta} N$인 것은 정확히 $M \twoheadrightarrow_{\beta\eta} Q$이고 $N \twoheadrightarrow_{\beta\eta} Q$인 $Q$가 있을 때이다.
4. (정규형의 유일성) 항이 갖는 $\to_{\beta\eta}$에 대한 정규형은 많아야 하나이다. $M =_{\beta\eta} N$이고 $N$이 베타–에타 정규형이면 $M \twoheadrightarrow_{\beta\eta} N$이고, $M$도 베타–에타 정규형이면 $M = N$이다.
:::

:::english
Lambda terms are as in "lambda term"; $\to_\beta$ and $=_\beta$ are as in "beta reduction"; $\to_\eta$, $\twoheadrightarrow_\eta$, $\to_{\beta\eta}$, $\twoheadrightarrow_{\beta\eta}$, $=_{\beta\eta}$ and beta-eta normal forms are as in "eta reduction"; $\to^{\le 1}$, confluence and normal forms are as in "confluent relation". $M$, $N$, $P$, $Q$ are terms.

1. (Eta against beta) If $M \to_\eta N$ and $M \to_\beta P$, then there is $Q$ with $N \to_\beta^{\le 1} Q$ and $P \twoheadrightarrow_\eta Q$.
2. (Eta against eta) If $M \to_\eta N$ and $M \to_\eta P$, then there is $Q$ with $N \to_\eta^{\le 1} Q$ and $P \to_\eta^{\le 1} Q$. Hence $\to_\eta$ is confluent.
3. (Confluence) $\to_{\beta\eta}$ is confluent. In particular $M =_{\beta\eta} N$ exactly when there is $Q$ with $M \twoheadrightarrow_{\beta\eta} Q$ and $N \twoheadrightarrow_{\beta\eta} Q$.
4. (Uniqueness of normal forms) A term has at most one normal form for $\to_{\beta\eta}$. If $M =_{\beta\eta} N$ and $N$ is a beta-eta normal form, then $M \twoheadrightarrow_{\beta\eta} N$, and if $M$ is also a beta-eta normal form, then $M = N$.
:::

## 직관

규칙이 두 종류이면 갈림길도 세 종류입니다. 베타끼리, 에타끼리, 그리고 베타와 에타입니다. 베타끼리는 처치–로서 정리가 이미 다루었습니다. 에타끼리는 한 걸음에 길이가 똑같이 줄고 새 레덱스가 복사되지 않아서 거의 바로 만납니다. 남은 것은 두 규칙이 부딪치는 곳입니다.

대부분의 갈림은 서로 다른 자리를 바꾼 것이라 나머지 자리를 마저 바꾸면 만납니다. 정말로 겹치는 자리는 둘입니다. 하나는 $\lambda x.(\lambda y.L)x$ 꼴로, 에타는 바깥의 $\lambda x$와 $x$를 지우고 베타는 안쪽의 $(\lambda y.L)x$를 바꿉니다. 다른 하나는 $(\lambda x.Kx)B$ 꼴로, 에타는 $\lambda x.Kx$를 $K$로 바꾸고 베타는 전체를 바꿉니다. 놀랍게도 두 경우 모두 결과가 처음부터 같은 항입니다. 앞의 것은 $\lambda y.L$이고 뒤의 것은 $KB$입니다.

걸음의 수가 고르지 않은 경우는 $(\lambda x.A)B$에서 $B$ 안을 에타로 바꾸고 전체를 베타로 바꾼 갈림입니다. $B$가 여러 번 복사되면 에타를 그만큼 여러 번 해야 합니다. 그래서 (1)의 에타 쪽은 여러 걸음입니다. 하지만 베타 쪽은 한 걸음을 넘지 않고, 이것이 교환을 이끌어 내기에 충분합니다.

## 증명

:::idea
(1)과 (2)는 $M$에 대한 귀납법입니다. $M$이 추상화일 때와 적용일 때, 두 걸음이 어디를 바꾸었는지로 경우를 나눕니다. (3)은 합류하는 관계의 (11)과 (12)입니다.
:::

:::hint
$M = \lambda(\operatorname{ren}_{\mathsf{s}}(N)v_0)$이고 베타가 몸통의 맨 바깥을 바꾸었다면 $\operatorname{ren}_{\mathsf{s}}(N)$은 추상화입니다. $N = \lambda K$로 두고 계산하면 대입의 합성 (7)의 마지막 식이 나옵니다.
:::

:::hint
$M = (\lambda A)B$이고 에타가 $\lambda A$의 맨 바깥을 바꾸었다면 $A = \operatorname{ren}_{\mathsf{s}}(K)v_0$입니다. 이때 $A[B]$를 계산해 보세요.
:::

:::proof
베타 축약의 진술을 "베타의 (1)", 에타 축약의 진술을 "에타의 (1)", [[composition-of-substitutions|대입의 합성]]의 진술을 "합성의 (7)", 합류하는 관계의 진술을 "관계의 (11)"처럼 인용한다. 원자 항에서는 두 종류의 걸음이 모두 나가지 않으므로 $M$은 추상화이거나 적용이다.

**(1)** 모든 $N$, $P$에 대한 주장으로 두고 $M$에 대한 귀납법(람다 항의 (1))을 쓴다.

*$M = \lambda L$인 경우.* 베타의 (1)에 의해 $P = \lambda L'$이고 $L \to_\beta L'$이다. 에타의 (1)에 의해 다음 둘 가운데 하나이다.

(가) $N = \lambda L''$, $L \to_\eta L''$. 귀납 가정에 의해 $L'' \to_\beta^{\le 1} Q'$, $L' \twoheadrightarrow_\eta Q'$인 $Q'$이 있고 $Q = \lambda Q'$이다. $\to_\eta$가 추상화에 맞으므로 관계의 (5)에 의해 $\lambda L' \twoheadrightarrow_\eta \lambda Q'$이다.

(나) $L = \operatorname{ren}_{\mathsf{s}}(N)v_0$. $L \to_\beta L'$을 베타의 (1)로 읽는다. $v_0$에서 나가는 걸음은 없으므로 두 경우가 있다.
- $L' = Kv_0$이고 $\operatorname{ren}_{\mathsf{s}}(N) \to_\beta K$이다. 베타의 (5)에 의해 $K = \operatorname{ren}_{\mathsf{s}}(N')$, $N \to_\beta N'$이다. $P = \lambda(\operatorname{ren}_{\mathsf{s}}(N')v_0) \to_\eta N'$이므로 $Q = N'$이다.
- $\operatorname{ren}_{\mathsf{s}}(N)$이 추상화이고 $L'$은 그 본체에 $v_0$을 넣은 것이다. [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 (4)에 의해 $N = \lambda K$이고 $\operatorname{ren}_{\mathsf{s}}(N) = \lambda \operatorname{ren}_{\mathsf{s}{\uparrow}}(K)$이다. 합성의 (7)에 의해 $L' = \operatorname{ren}_{\mathsf{s}{\uparrow}}(K)[v_0] = K$이다. 따라서 $P = \lambda K = N$이고 $Q = N$이다.

*$M = AB$인 경우.* 에타의 (1)에 의해 $N = A'B$, $A \to_\eta A'$이거나 $N = AB'$, $B \to_\eta B'$이다. 베타의 걸음이 성분 안에서 일어난 경우부터 본다.
- 두 걸음이 서로 다른 성분을 바꾸었으면, 바뀐 두 성분을 모은 항이 $Q$이다. $N \to_\beta Q$이고 $P \to_\eta Q$이다.
- 두 걸음이 같은 성분을 바꾸었으면, 그 성분에 귀납 가정을 쓰고 다른 성분을 그대로 붙인다. (가)와 같이 적용에 맞는 것을 쓴다.

남은 것은 $A = \lambda L$이고 $P = L[B]$인 경우이다.
- $N = AB'$, $B \to_\eta B'$이면 $N = (\lambda L)B' \to_\beta L[B']$이고, 에타의 (3)에 의해 $L[B] \twoheadrightarrow_\eta L[B']$이다. $Q = L[B']$이다.
- $N = A'B$, $\lambda L \to_\eta A'$이고 에타의 (1)의 (i), 곧 $A' = \lambda L'$, $L \to_\eta L'$이면 $N = (\lambda L')B \to_\beta L'[B]$이고, 에타의 (3)에 의해 $L[B] \to_\eta L'[B]$이다. $Q = L'[B]$이다.
- $N = A'B$이고 에타의 (1)의 (ii), 곧 $L = \operatorname{ren}_{\mathsf{s}}(A')v_0$이면, 합성의 (7)에 의해
  $$
  \begin{aligned}
  P &= (\operatorname{ren}_{\mathsf{s}}(A')v_0)[B] \\
  &= \operatorname{ren}_{\mathsf{s}}(A')[B]\,B \\
  &= A'B = N
  \end{aligned}
  $$
  이다. $Q = N$이다.

**(2)** 역시 $M$에 대한 귀납법이다. $M = AB$이면 두 걸음은 성분 안에서 일어난다. 서로 다른 성분이면 바뀐 두 성분을 모으고, 같은 성분이면 귀납 가정을 쓴다. $M = \lambda L$이면 에타의 (1)로 나눈다.
- 둘 다 (i)이면 $L$에 귀납 가정을 쓴다.
- 둘 다 (ii)이면 $\operatorname{ren}_{\mathsf{s}}(N)v_0 = L = \operatorname{ren}_{\mathsf{s}}(P)v_0$이고, 합성의 (8)에 의해 $\operatorname{ren}_{\mathsf{s}}$는 단사이므로 $N = P$이다. $Q = N$이다.
- 하나가 (ii), 하나가 (i)이라 하자. 진술이 $N$과 $P$에 대해 대칭이므로 $L = \operatorname{ren}_{\mathsf{s}}(N)v_0$, $P = \lambda L'$, $L \to_\eta L'$으로 둔다. $v_0$에서 나가는 걸음은 없으므로 에타의 (1)에 의해 $L' = Kv_0$, $\operatorname{ren}_{\mathsf{s}}(N) \to_\eta K$이다. 에타의 (4)에 의해 $K = \operatorname{ren}_{\mathsf{s}}(N')$, $N \to_\eta N'$이고 $P = \lambda(\operatorname{ren}_{\mathsf{s}}(N')v_0) \to_\eta N'$이다. $Q = N'$이다.

관계의 (8)에 의해 $\to_\eta$는 합류한다.

**(3)** (1)은 $\to_1$이 $\to_\eta$이고 $\to_2$가 $\to_\beta$일 때 관계의 (11)의 가정이다. 따라서 $\to_\eta$와 $\to_\beta$는 교환한다. $\to_\beta$는 [[church-rosser-theorem|처치–로서 정리]]에 의해, $\to_\eta$는 (2)에 의해 합류하므로 관계의 (12)에 의해 합집합 $\to_{\beta\eta}$는 합류한다. 둘째 문장은 관계의 (9)이다.

**(4)** 관계의 (10)이다.
:::

## 예시와 반례

:::example[두 규칙이 겹치는 두 자리]
$M = \lambda((\lambda v_0)v_0)$에서 에타로 바깥을 지우면 $\lambda v_0$이고, 베타로 안쪽을 바꾸어도 $\lambda v_0$입니다. $M = (\lambda(v_3v_0))v_5$에서 에타로 왼쪽을 바꾸면 $v_2v_5$이고, 베타로 전체를 바꾸면 $(v_3v_0)[v_5] = v_2v_5$입니다. 두 경우 모두 갈라진 두 항이 이미 같습니다.
:::

:::example[에타 쪽이 두 걸음 필요한 갈림]
$B = \lambda(v_4v_0)$이면 $B \to_\eta v_3$입니다. $M = (\lambda(v_0v_0))B$에서 에타로 가면 $N = (\lambda(v_0v_0))v_3$이고 베타로 가면 $P = BB$입니다. $N \to_\beta v_3v_3$은 한 걸음이지만 $BB \to_\eta v_3B \to_\eta v_3v_3$은 두 걸음입니다.
:::

:::example[베타–에타 동치가 아닌 두 항]
$\mathsf{K} = \lambda\lambda v_1$과 $\mathsf{I} = \lambda v_0$에서는 베타의 걸음도 에타의 걸음도 나가지 않습니다. 둘은 서로 다른 베타–에타 정규형이므로 (4)에 의해 베타–에타 동치가 아닙니다. 외연성을 더해도 모든 항이 같아지지는 않습니다.
:::

:::counterexample[베타 정규형이지만 베타–에타 정규형이 아닌 항]
$\lambda\lambda(v_1v_0)$은 [[beta-normal-form|베타 정규형]]이지만 $\lambda\lambda(v_1v_0) \to_\eta \lambda v_0$입니다. $\lambda\lambda(v_1v_0)$과 $\lambda v_0$은 서로 다른 베타 정규형이어서 베타 동치가 아니지만 베타–에타 동치입니다. (4)의 유일성은 베타–에타 정규형에 대한 것입니다.
:::

## 확인 질문

:::check[(1)에서 $N \to_\beta^{\le 1} Q$의 $0$걸음은 실제로 일어나는가?]
일어납니다. $M = \lambda((\lambda v_0)v_0)$에서 $N = P = \lambda v_0$이고, $\lambda v_0$에서 나가는 걸음이 없으므로 $Q = N$일 수밖에 없습니다.
:::

:::check[(1)과 (2)로 얻은 $\to_{\beta\eta}$의 합류에서 처치–로서 정리를 쓰지 않아도 되는가?]
(1)과 (2)만으로는 모자랍니다. 이 둘은 에타가 끼어 있는 갈림만 다룹니다. 합류하는 관계의 (12)는 $\to_\beta$ 자신이 합류한다는 것도 가정하고, 이 증명은 그것을 처치–로서 정리에서 가져옵니다.
:::
