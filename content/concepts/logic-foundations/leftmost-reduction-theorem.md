---
title: 가장 왼쪽 축약 정리
title_en: Leftmost Reduction Theorem
aliases: [가장 왼쪽 축약의 정규화 정리, 가장 왼쪽 축약, 람다 항의 정규 순서 축약, leftmost reduction, normal order reduction, normalization theorem for leftmost reduction]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 레덱스 가운데 가장 왼쪽에서 시작하는 것만 골라 줄이는 축약을 정하고, 베타 정규형을 갖는 항은 이 순서로 줄이면 반드시 그 정규형에 닿는다는 것을 표준화 정리에서 끌어낸다. 정규형이 없는 것은 정확히 이 축약이 끝없이 이어질 때이다.
requires: [standardization-theorem, standard-reduction-relation, head-reduction-of-lambda-terms, beta-normal-form, church-rosser-theorem, beta-reduction, confluence-of-a-relation, renaming-and-simultaneous-substitution, lambda-term, closure-under-operations]
proof: full
sources:
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/LocallyNameless/Untyped/LeftmostReduction.lean:39, Leftmost; :55, Leftmost.steps_isAbs_r; :61, Leftmost.steps_app_l_cong; :77, Leftmost.steps_app_r_cong; :90, Leftmost.of_cbn; :121, Leftmost.of_standard; :139, Leftmost.normalization"
    checked: original
    note: "출처는 레덱스에 왼쪽부터 0, 1, 2, … 의 위치를 매기고(BetaAt.lean:44) 위치 0 의 레덱스를 줄이는 것으로 정한다. 이 항목은 위치를 매기지 않고 레덱스 전체의 세 규칙에 대한 닫힘으로 정한다. (3)이 출처의 normalization 이고, 표준 축약의 목표가 정규형이면 가장 왼쪽 축약이라는 증명의 길도 같다."
  - ref: open-logic-project-text
    loc: "β-reduction 절, digress 환경의 글, content/lambda-calculus/syntax/beta.tex:88–98"
    checked: original
    note: "출처는 이 순서를 natural strategy 라 부르고, 어떤 순서로든 정규형에 닿는 항은 이 순서로도 닿는다는 (3)을 증명 없이 말한다."
  - ref: plfa
    loc: "Untyped 장, Evaluation 절, src/plfa/part2/Untyped.lagda.md:577–590"
    checked: original
    note: "출처는 이 순서를 normal order reduction, leftmost outermost reduction 이라 부르고, (3)에 해당하는 성질을 증명 없이 말한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
원자 항과 [[lambda-term|람다 항]], 그 집합 $\Lambda$는 람다 항 항목의 것이고, $B_\beta$, $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$, 베타 레덱스는 [[beta-reduction|베타 축약]]의 것, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\to_{\mathrm h}$는 [[head-reduction-of-lambda-terms|머리 축약]]의 것이다. $\to^n$, $\twoheadrightarrow$는 [[confluence-of-a-relation|합류하는 관계]]의 것이다. $M$, $N$, $L$, $P$, $Q$와 프라임을 붙인 것은 항이고 $m$, $n$은 수이다.

**가장 왼쪽 축약.** $\Lambda \times \Lambda$ 위의 다음 규칙 전체를 생각한다.
- 전제가 $(M, M')$이고 결론이 $(\lambda M, \lambda M')$인 규칙
- $M$이 추상화가 아닐 때, 전제가 $(M, M')$이고 결론이 $(MN, M'N)$인 규칙
- $M$이 추상화가 아닌 베타 정규형일 때, 전제가 $(N, N')$이고 결론이 $(MN, MN')$인 규칙

$B_\beta$의 이 규칙들에 대한 [[closure-under-operations|닫힘]]을 $\to_\ell$로 쓰고, $M \to_\ell M'$이면 $M$이 $M'$으로 **가장 왼쪽 축약**(leftmost reduction)의 한 걸음에 간다고 한다. $\to_\ell$에 대한 $\to^n$과 $\twoheadrightarrow$를 $\to_\ell^n$, $\twoheadrightarrow_\ell$로 쓴다.

다음이 성립한다.

1. (한 걸음의 꼴) 원자 항에서 나가는 $\to_\ell$의 걸음은 없다. $\lambda M \to_\ell P$인 것은 정확히 $P = \lambda M'$이고 $M \to_\ell M'$인 $M'$이 있을 때이다. $MN \to_\ell P$인 것은 정확히 다음과 같을 때이다.
   - $M = \lambda L$이면, $P = L[N]$일 때이다.
   - $M$이 추상화도 베타 정규형도 아니면, $P = M'N$이고 $M \to_\ell M'$인 $M'$이 있을 때이다.
   - $M$이 추상화가 아닌 베타 정규형이면, $P = MN'$이고 $N \to_\ell N'$인 $N'$이 있을 때이다.
2. (갈 길이 하나) $M \to_{\mathrm h} P$이면 $M \to_\ell P$이고, $M \to_\ell P$이면 $M \to_\beta P$이다. $M$이 베타 정규형이면 $M \to_\ell P$인 $P$가 없고, 베타 정규형이 아니면 정확히 하나 있다. 따라서 $\to_\ell$에 대한 정규형은 정확히 베타 정규형이다.
3. (정규형에 닿는다) $N$이 베타 정규형이고 $M \twoheadrightarrow_\beta N$이면 $M \twoheadrightarrow_\ell N$이다. 더 일반적으로 $N$이 베타 정규형이고 $M =_\beta N$이면 $M \twoheadrightarrow_\ell N$이다.
4. (정규형을 갖는지) $M$이 베타 정규형을 갖지 않는 것은 정확히 모든 $n$에서 $M \to_\ell^n Q$인 $Q$가 있을 때이다. $M$이 베타 정규형 $N$을 가지면 $M \to_\ell^n N$인 $n$이 정확히 하나 있고, $M \to_\ell^m Q$이면 $m \le n$이고 $Q \to_\ell^{n-m} N$이다.
:::

:::english
Atomic terms, lambda terms and their set $\Lambda$ are as in "lambda term"; $B_\beta$, $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$ and beta redexes are as in "beta reduction"; $M[N]$ is as in "renaming and simultaneous substitution"; beta normal forms are as in "beta normal form"; $\to_{\mathrm h}$ is as in "head reduction". $\to^n$ and $\twoheadrightarrow$ are as in "confluent relation". $M$, $N$, $L$, $P$, $Q$, with or without primes, are terms, and $m$, $n$ are numbers.

**Leftmost reduction.** Consider all of the following rules on $\Lambda \times \Lambda$.
- The rule with premise $(M, M')$ and conclusion $(\lambda M, \lambda M')$.
- For $M$ not an abstraction, the rule with premise $(M, M')$ and conclusion $(MN, M'N)$.
- For $M$ a beta normal form that is not an abstraction, the rule with premise $(N, N')$ and conclusion $(MN, MN')$.

The closure of $B_\beta$ under these rules is written $\to_\ell$, and if $M \to_\ell M'$ we say that $M$ goes to $M'$ in one step of **leftmost reduction**. The relations $\to^n$ and $\twoheadrightarrow$ for $\to_\ell$ are written $\to_\ell^n$ and $\twoheadrightarrow_\ell$.

The following hold.

1. (Shape of a step) No step of $\to_\ell$ leaves an atomic term. $\lambda M \to_\ell P$ exactly when there is $M'$ with $P = \lambda M'$ and $M \to_\ell M'$. $MN \to_\ell P$ holds exactly in the following cases.
   - If $M = \lambda L$: when $P = L[N]$.
   - If $M$ is neither an abstraction nor a beta normal form: when there is $M'$ with $P = M'N$ and $M \to_\ell M'$.
   - If $M$ is a beta normal form that is not an abstraction: when there is $N'$ with $P = MN'$ and $N \to_\ell N'$.
2. (Only one way to go) If $M \to_{\mathrm h} P$, then $M \to_\ell P$; if $M \to_\ell P$, then $M \to_\beta P$. If $M$ is a beta normal form, there is no $P$ with $M \to_\ell P$; otherwise there is exactly one. Hence the normal forms for $\to_\ell$ are exactly the beta normal forms.
3. (It reaches the normal form) If $N$ is a beta normal form and $M \twoheadrightarrow_\beta N$, then $M \twoheadrightarrow_\ell N$. More generally, if $N$ is a beta normal form and $M =_\beta N$, then $M \twoheadrightarrow_\ell N$.
4. (Having a normal form) $M$ has no beta normal form exactly when for every $n$ there is $Q$ with $M \to_\ell^n Q$. If $M$ has the beta normal form $N$, there is exactly one $n$ with $M \to_\ell^n N$, and whenever $M \to_\ell^m Q$, we have $m \le n$ and $Q \to_\ell^{n-m} N$.
:::

## 직관

레덱스가 여러 개 있을 때 항을 적은 글에서 가장 왼쪽에서 시작하는 것을 골라 줄이는 것이 가장 왼쪽 축약입니다. 적용 $MN$의 기호열은 $@MN$이므로, $MN$이 그 자체로 레덱스이면 그 시작인 $@$가 맨 앞입니다. 아니면 $M$ 안의 레덱스가 $N$ 안의 것보다 앞에 있습니다. 그래서 $M$ 안을 먼저 줄이고, $M$에 줄일 곳이 없을 때에만 $N$으로 넘어갑니다. 세 규칙의 조건이 이 순서를 적은 것입니다.

이 순서의 좋은 점은 버려질지도 모르는 인수를 미리 계산하지 않는다는 데 있습니다. 바깥의 함수가 인수를 버릴지도 모르는데 인수부터 계산하면, 끝나지 않는 계산에 빠질 수 있습니다. 바깥부터 줄이면 버려질 인수는 계산되기 전에 버려집니다. 그래서 정규형이 있기만 하면 이 순서로 닿습니다. 걸음이 가장 적다는 말은 아닙니다. 인수를 계산하지 않고 복사하므로 같은 계산을 여러 번 할 수 있습니다.

머리 축약과 비교하면, 머리 축약은 추상화나 원자 항이 머리인 항에서 멈추고 가장 왼쪽 축약은 거기서 안으로 들어가 계속합니다. 갈 길이 하나라는 점은 같습니다.

(4)는 정규형이 있는지 찾아보는 방법 하나를 줍니다. 가장 왼쪽 축약을 계속해 보면 됩니다. 정규형이 있으면 언젠가 멈춥니다. 다만 아직 멈추지 않았다는 것만으로는 앞으로 멈출지를 알 수 없습니다.

## 증명

:::idea
표준화 정리로 베타 축약을 표준 축약으로 바꿉니다. 목표가 정규형이면 표준 축약의 단계 하나하나가 가장 왼쪽 축약입니다.
:::

:::hint
(3)은 $N$에 대한 귀납법입니다. 표준 축약을 되읽으면 머리 축약 뒤에 성분들의 표준 축약이 남습니다.
:::

:::hint
$N = A'B'$이 정규형이면 $A'$은 추상화가 아닙니다. $A$에서 $A'$으로 가는 도중에 추상화가 나올 수 있을까요? 추상화에서 나가는 걸음은 추상화로 갑니다.
:::

:::proof
베타 축약의 진술을 "베타의 (1)", 베타 정규형 항목의 진술을 "정규형의 (1)", 머리 축약의 진술을 "머리의 (4)"처럼 인용한다. 닫힘의 성질은 규칙에 대해 닫힌 가장 작은 부분집합의 번호로 인용한다.

**(1)** $\to_\beta$는 $B_\beta$를 포함하고 적용과 추상화에 맞으므로 세 규칙에 대해 닫혀 있다. 닫힘의 (3)에 의해 $\to_\ell$은 $\to_\beta$에 포함된다. 특히 베타 정규형에서 나가는 $\to_\ell$의 걸음은 없다.

닫힘의 (5)에 의해 $\to_\ell$의 원소는 $B_\beta$의 원소이거나 전제가 $\to_\ell$의 원소인 규칙의 결론이고, 그런 쌍은 모두 $\to_\ell$의 원소이다. 왼쪽 성분이 원자 항인 것은 없고, 추상화인 것은 첫째 규칙의 결론뿐이다. 왼쪽 성분이 $MN$이라 하자. $M = \lambda L$이면 둘째와 셋째 규칙은 $M$이 추상화가 아닐 것을 요구하므로 $B_\beta$의 원소 $(MN, L[N])$뿐이다. $M$이 추상화도 베타 정규형도 아니면 둘째 규칙의 결론뿐이다. $M$이 추상화가 아닌 베타 정규형이면 $M$에서 나가는 걸음이 없어 둘째 규칙은 쓸 수 없고, 셋째 규칙의 결론뿐이다.

**(2)** 둘째 포함은 (1)에서 보였다. 첫째 포함을 보이려면 머리의 (2)에 의해 $(\lambda L)NN_1 \cdots N_k \to_\ell L[N]N_1 \cdots N_k$를 보이면 된다. $k = 0$이면 $B_\beta$의 원소이다. $k$에서 성립하면 $(\lambda L)NN_1 \cdots N_k$는 적용이므로 추상화가 아니고, 둘째 규칙에 의해 $N_{k+1}$을 덧붙여도 성립한다.

$M$이 베타 정규형이 아니면 $M \to_\ell P$인 $P$가 정확히 하나라는 것을 $M$에 대한 귀납법(람다 항의 (1))으로 보인다. 원자 항은 정규형의 (1)에 의해 베타 정규형이다. $\lambda M$이 베타 정규형이 아니면 $M$도 아니므로 귀납 가정과 (1)에서 나온다. $MN$이 베타 정규형이 아니라 하자. $M = \lambda L$이면 (1)에 의해 $L[N]$ 하나이다. $M$이 추상화도 베타 정규형도 아니면 $M$에 대한 귀납 가정과 (1)에서 나온다. $M$이 추상화가 아닌 베타 정규형이면 정규형의 (1)에 의해 $N$이 베타 정규형이 아니므로 $N$에 대한 귀납 가정과 (1)에서 나온다.

**(3)** 먼저 두 가지를 적어 둔다. 추상화에서 나가는 $\to_\ell$의 걸음은 (1)에 의해 추상화로 가므로,

(가) $A \twoheadrightarrow_\ell A'$이고 $A'$이 추상화가 아니면 $A$에서 $A'$으로 가는 $\to_\ell$의 열에 나오는 항은 모두 추상화가 아니다. 따라서 둘째 규칙을 걸음마다 써서 $AB \twoheadrightarrow_\ell A'B$이다.

(나) $A'$이 추상화가 아닌 베타 정규형이고 $B \twoheadrightarrow_\ell B'$이면 셋째 규칙을 걸음마다 써서 $A'B \twoheadrightarrow_\ell A'B'$이다.

[[standardization-theorem|표준화 정리]]에 의해 $M \twoheadrightarrow_\beta N$이면 $M \triangleright_{\mathrm s} N$이다. $N$이 베타 정규형이고 $M \triangleright_{\mathrm s} N$이면 $M \twoheadrightarrow_\ell N$이라는 것을 모든 $M$에 대한 주장으로 두고 $N$에 대한 귀납법으로 보인다. [[standard-reduction-relation|표준 축약]]의 (1)로 되읽는다.

- $N$이 원자 항이면 $M \twoheadrightarrow_{\mathrm h} N$이고 (2)에 의해 $M \twoheadrightarrow_\ell N$이다.
- $N = \lambda A'$이면 $M \twoheadrightarrow_{\mathrm h} \lambda A$이고 $A \triangleright_{\mathrm s} A'$인 $A$가 있다. 정규형의 (1)에 의해 $A'$은 베타 정규형이므로 귀납 가정에 의해 $A \twoheadrightarrow_\ell A'$이고, 첫째 규칙에 의해 $\lambda A \twoheadrightarrow_\ell \lambda A'$이다. (2)에 의해 $M \twoheadrightarrow_\ell \lambda A$이므로 $M \twoheadrightarrow_\ell N$이다.
- $N = A'B'$이면 $M \twoheadrightarrow_{\mathrm h} AB$이고 $A \triangleright_{\mathrm s} A'$, $B \triangleright_{\mathrm s} B'$인 $A$, $B$가 있다. 정규형의 (1)에 의해 $A'$과 $B'$은 베타 정규형이고 $A'$은 추상화가 아니다. 귀납 가정에 의해 $A \twoheadrightarrow_\ell A'$이고 $B \twoheadrightarrow_\ell B'$이다. (2), (가), (나)에 의해 $M \twoheadrightarrow_\ell AB \twoheadrightarrow_\ell A'B \twoheadrightarrow_\ell A'B'$이다.

$M =_\beta N$이고 $N$이 베타 정규형이면 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $M \twoheadrightarrow_\beta N$이다.

**(4)** (2)에 의해 $\to_\ell$은 머리의 (4)의 가정을 만족하고 그 정규형은 정확히 베타 정규형이다. $M$이 베타 정규형 $N$을 가지면 (3)에 의해 $M \twoheadrightarrow_\ell N$이고, $M \twoheadrightarrow_\ell N$이면 (2)에 의해 $M \twoheadrightarrow_\beta N$이다. 따라서 베타 정규형 $N$을 갖는 것과 $\to_\ell$에 대한 정규형 $N$을 갖는 것은 같다. 첫째 문장은 머리의 (4)의 (iii)이고 둘째 문장은 (ii)이다.
:::

## 예시와 반례

:::example[머리 축약이 멈춘 뒤의 가장 왼쪽 축약]
$v_0(\mathsf{I}v_1)(\mathsf{I}v_2)$는 머리가 변수이므로 머리 축약의 걸음이 없습니다. 가장 왼쪽 축약은 왼쪽 성분 $v_0(\mathsf{I}v_1)$을 먼저 정규형으로 만들고 오른쪽으로 넘어갑니다.
$$
\begin{aligned}
v_0(\mathsf{I}v_1)(\mathsf{I}v_2) &\to_\ell v_0v_1(\mathsf{I}v_2) \\
&\to_\ell v_0v_1v_2
\end{aligned}
$$
:::

:::example[끝나지 않는 인수를 버리는 경우]
$\lambda(\mathsf{K}v_0\boldsymbol{\Omega})$에서 $\lambda$ 아래의 가장 왼쪽 레덱스는 $\mathsf{K}v_0$이고, 두 걸음 뒤에 $\lambda v_0$에 닿습니다. $\boldsymbol{\Omega}$를 먼저 줄이려 하면 제자리를 돌지만, 가장 왼쪽 축약은 $\boldsymbol{\Omega}$에 손을 대지 않습니다.
:::

:::counterexample[가장 왼쪽 축약이 적용의 왼쪽에 맞지 않는 항]
$M = \lambda(\mathsf{I}(v_0v_0))$이면 $M \to_\ell \lambda(v_0v_0)$입니다. 그러나 $Mv_1$에서 나가는 가장 왼쪽 걸음은 바깥의 레덱스를 줄여 $\mathsf{I}(v_1v_1)$로 가고, $(\lambda(v_0v_0))v_1$로 가지 않습니다. 둘째 규칙의 "$M$이 추상화가 아닐 때"가 이것을 막습니다. 그래서 증명에서 (가)를 따로 확인해야 했습니다.
:::

## 확인 질문

:::check[$\mathsf{I}v_0(\mathsf{I}v_1)$의 가장 왼쪽 축약을 끝까지 적으면?]
$\mathsf{I}v_0(\mathsf{I}v_1) \to_\ell v_0(\mathsf{I}v_1) \to_\ell v_0v_1$로 두 걸음입니다. 첫 걸음은 둘째 규칙, 둘째 걸음은 $v_0$이 추상화가 아닌 베타 정규형이므로 셋째 규칙입니다.
:::

:::check[가장 왼쪽 축약을 하다가 앞에 나온 항이 다시 나왔다. 무엇을 알 수 있는가?]
처음 항이 베타 정규형을 갖지 않는다는 것입니다. $M \to_\ell^m P$이고 $P \to_\ell^k P$, $k \ge 1$이라 합시다. $P$가 되풀이되므로 모든 $n$에서 길이 $n$인 열이 $P$에서, 따라서 $M$에서 시작하고, (4)에 의해 $M$은 베타 정규형을 갖지 않습니다.
:::
