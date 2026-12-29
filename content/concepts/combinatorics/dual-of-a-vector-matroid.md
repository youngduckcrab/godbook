---
title: 선형 매트로이드의 쌍대
title_en: Dual of a Vector Matroid
aliases: [선형 매트로이드의 쌍대, 표현 가능한 매트로이드의 쌍대, 벡터들의 일차관계의 공간, dual of a vector matroid, dual of a representable matroid, matroid of the relation space]
kind: theorem
field: combinatorics
msc: ["05B35", "15A03"]
level: undergrad
summary: 벡터 v_e 들 사이의 일차관계 전체는 함수 공간의 부분공간을 이룬다. 이 부분공간 위에서 e 자리의 값을 읽는 범함수들의 선형 매트로이드가 v 의 선형 매트로이드의 쌍대이다. 따라서 어떤 체 위에서 표현 가능한 매트로이드의 쌍대는 같은 체 위에서 표현 가능하다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set, dual-space, matroid, bases-of-a-matroid, rank-function-of-a-matroid, closure-in-a-matroid, vector-matroid, dual-matroid]
proof: full
sources:
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "5.3 Duality, p.17–18; Section 4, Example 4.3 p.10, Example 4.4 p.11, Example 4.8 p.13"
    checked: original
    note: "벡터들이 공간을 생성한다고 하고, 계수의 공간에서 그 공간으로의 전사의 핵의 쌍대공간에서 좌표 범함수의 상을 잡아 쌍대를 표현한다. (2)의 범함수들이 바로 그것이다. 출처는 랭크를 차원으로 계산하여 확인하고, 여기서는 두 매트로이드의 기저를 직접 견주며, 벡터들이 공간을 생성한다는 가정을 두지 않았다. Example 4.3 과 4.4 는 부분공간에서 좌표 범함수를 제한한 매트로이드와 몫공간의 매트로이드이고, 둘이 쌍대라고 적는다. Example 4.8 은 그래프 매트로이드의 쌍대를 벡터로 표현한다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.5 A few structural results, Duality, p.116"
    checked: original
    note: "'The dual of a linear matroid is linear' 라는 진술과, 부분공간의 매트로이드의 쌍대가 직교여공간의 매트로이드라는 말이 증명 없이 있다."
  - ref: ardila-geometry-of-geometries
    loc: "2. Matroids, p.4"
    checked: original
    note: "행공간이 U 인 행렬의 열의 매트로이드의 쌍대는 행공간이 U 의 직교여공간인 행렬의 열의 매트로이드라고 증명 없이 적는다. (2)를 행렬의 말로 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드와 독립은 [[matroid]], 기저, 기저 전체의 집합 $\mathscr{B}_M$과 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 선형 매트로이드 $M(v)$, "$v$에 관하여 일차독립", $\operatorname{span}_K v(A)$, 표현 가능은 [[vector-matroid|선형 매트로이드]], 쌍대 매트로이드 $M^{*}$는 [[dual-matroid|쌍대 매트로이드]]의 것이다. $K$는 [[field|체]]이고, 유한집합 $E$에서 $K$로의 함수 전체의 벡터공간 $K^E$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 차원 $\dim_K$는 [[dimension-over-a-field|체 위의 차원]], 쌍대공간 $W^{\vee}$와 선형 범함수는 [[dual-space|쌍대공간과 쌍대기저]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

$V$는 $K$ 위의 유한차원 벡터공간, $E$는 [[finite-set|유한집합]], $v : E \to V$는 함수이고 $M = M(v)$, $r = r(M)$이라 하자. $v$의 일차관계 전체의 집합을
$$
\begin{aligned}
W = \Bigl\{&f \in K^E : \\
&\sum_{e \in E} f(e)\,v_e = 0_V\Bigr\}
\end{aligned}
$$
로 둔다. $e \in E$마다 $f \in W$에서의 값이 $f(e)$인 함수를 $\omega_e : W \to K$로 쓴다. 다음이 성립한다.

1. (일차관계의 공간) $W$는 $K^E$의 부분공간이고 $\dim_K W = |E| - r$이다. $B$가 $M$의 기저이면, $f \in W$를 $E - B$로 제한한 함수 $f|_{E-B}$로 보내는 함수 $W \to K^{E-B}$는 동형사상이다.
2. (쌍대의 벡터) 모든 $e \in E$에서 $\omega_e \in W^{\vee}$이고, $e$에서의 값이 $\omega_e$인 함수 $\omega : E \to W^{\vee}$에 대하여 $M(v)^{*} = M(\omega)$이다.
3. (표현 가능성) 매트로이드 $N$이 $K$ 위에서 표현 가능한 것은 정확히 $N^{*}$가 $K$ 위에서 표현 가능할 때이다.
:::

:::english
Matroids and independent sets, bases, the set $\mathscr{B}_M$ of all bases and $r(M)$ are as in their entries; the vector matroid $M(v)$, the phrase "linearly independent with respect to $v$", $\operatorname{span}_K v(A)$ and representability are as in the entry on vector matroids, and the dual matroid $M^{*}$ is as in the entry on dual matroids. $K$ is a field, and the vector space $K^E$ of all functions from a finite set $E$ to $K$, the dimension $\dim_K$, the dual space $W^{\vee}$ and linear functionals are as in their entries. Sums over a finite set are as in the entry on sums over a finite set in an abelian group.

Let $V$ be a finite-dimensional vector space over $K$, let $E$ be a finite set, let $v : E \to V$ be a function, and put $M = M(v)$ and $r = r(M)$. Let the set of all linear relations of $v$ be
$$
\begin{aligned}
W = \Bigl\{&f \in K^E : \\
&\sum_{e \in E} f(e)\,v_e = 0_V\Bigr\}.
\end{aligned}
$$
For each $e \in E$, the function whose value at $f \in W$ is $f(e)$ is written $\omega_e : W \to K$. The following hold.

1. (The space of linear relations) $W$ is a subspace of $K^E$ and $\dim_K W = |E| - r$. If $B$ is a basis of $M$, then the function $W \to K^{E-B}$ sending $f \in W$ to its restriction $f|_{E-B}$ to $E - B$ is an isomorphism.
2. (Vectors for the dual) $\omega_e \in W^{\vee}$ for every $e \in E$, and for the function $\omega : E \to W^{\vee}$ whose value at $e$ is $\omega_e$ we have $M(v)^{*} = M(\omega)$.
3. (Representability) A matroid $N$ is representable over $K$ exactly when $N^{*}$ is representable over $K$.
:::

## 직관

벡터 $v_e$들을 하나의 물건으로 보는 방법이 둘 있습니다. 하나는 벡터들이 생성하는 공간을 보는 것이고, 다른 하나는 벡터들 사이의 일차관계를 모두 모아 보는 것입니다. 매트로이드 $M(v)$는 앞의 눈으로 본 것이고, 쌍대는 뒤의 눈으로 본 것입니다.

기저 $B$를 하나 잡으면 나머지 벡터는 모두 $B$의 벡터로 적힙니다. 그러므로 일차관계 $f$에서 $B$ 밖의 계수는 마음대로 정할 수 있고, 그것을 정하면 $B$ 안의 계수가 저절로 정해집니다. 곧 $B$ 밖의 자리들이 일차관계의 공간 $W$의 좌표가 됩니다. "$B$가 기저인 것"과 "$B$ 밖의 자리가 $W$의 좌표계인 것"이 같다는 것이 정리의 내용이고, 이것이 바로 여집합을 기저로 하는 쌍대입니다.

유한체에서는 같은 이야기가 부호의 언어로 나타납니다. 부분공간과 그것에 직교하는 부분공간의 관계가 여기의 쌍대에 해당합니다.

## 증명

:::idea
$M$의 기저 $B$마다 제한 $W \to K^{E-B}$가 동형사상임을 보인다. 그러면 $(\omega_e)_{e \in E - B}$는 일차독립이다. 거꾸로 $M(\omega)$의 기저 $D$를 잡으면 $D$의 범함수가 $W^{\vee}$를 생성하므로, $D$에서 $0$인 일차관계는 $0$뿐이다. 이것은 $E - D$의 벡터가 일차독립이라는 말이다.
:::

:::hint
$B$가 기저이고 $B$ 밖의 계수 $g(e)$를 아무렇게나 정했다면, $B$ 안의 계수는 어떻게 정해야 일차관계가 됩니까?
:::

:::hint
$f \in W$이고 $W^{\vee}$를 생성하는 범함수들이 모두 $f$에서 $0$이면 $f$는 무엇입니까?
:::

:::proof
**(1)의 증명.** $f \in K^E$에서의 값이 $\sum_{e \in E} f(e)v_e$인 함수 $\Phi : K^E \to V$는 $K$-선형사상이고([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (6)), $W = \operatorname{Ker} \Phi$이다. 따라서 $W$는 부분공간이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)).

$B$가 $M$의 기저라 하자. $r_M(B) = r_M(E)$이므로 $\operatorname{cl}_M(B) = E$이고([[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (1)의 (iv)), [[vector-matroid|선형 매트로이드]]의 (3)의 (ii)에 의해 모든 $e \in E$에서 $v_e \in \operatorname{span}_K v(B)$이다. $g \in K^{E-B}$라 하자. $-\sum_{e \in E-B} g(e)v_e$는 $\operatorname{span}_K v(B)$에 속하므로
$$
\sum_{e \in B} c(e)\,v_e = -\sum_{e \in E-B} g(e)\,v_e
$$
인 $c : B \to K$가 있고, $B$가 일차독립이므로 하나뿐이다(두 $c$의 차를 계수로 하는 일차결합이 $0_V$이다). $B$에서 $c$, $E - B$에서 $g$인 함수 $f \in K^E$는 $W$의 원소이고 $f|_{E-B} = g$이다. 거꾸로 $f \in W$이고 $f|_{E-B} = g$이면 $f|_B$는 위의 식을 만족하는 $c$이다. 따라서 $g$마다 $f|_{E-B} = g$인 $f \in W$가 정확히 하나 있다. 곧 제한은 전단사이다. 연산이 점마다 정해져 있으므로 제한은 선형사상이고, 따라서 동형사상이다. 그러므로 $\dim_K W = \dim_K K^{E-B} = |E - B| = |E| - r$이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4), [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)).

**(2)의 증명.** $\omega_e$가 선형인 것은 연산이 점마다 정해져 있기 때문이다. (1)과 [[dual-space|쌍대공간과 쌍대기저]]의 (3)에 의해 $\dim_K W^{\vee} = |E| - r$이다. $\mathscr{B}_{M(\omega)} = \{E - B : B \in \mathscr{B}_M\}$임을 보인다.

*$B \in \mathscr{B}_M$이라 하자.* $c : E - B \to K$가 $\sum_{e \in E-B} c(e)\omega_e = o$라 하자($o$는 영사상이다). $d \in E - B$이면 (1)에 의해 $E - B$에서 $f(d) = 1$이고 다른 점에서는 $f(e) = 0$인 $f \in W$가 있다. 이 $f$에서의 값을 보면 $c(d) = 0$이다. 따라서 $E - B$는 $\omega$에 관하여 일차독립이다. $M(\omega)$의 랭크는 $\dim_K W^{\vee} = |E| - r$ 이하이고([[vector-matroid|선형 매트로이드]]의 (3)의 (i)) $|E - B| = |E| - r$이므로, $E - B$는 $M(\omega)$의 기저이고 $r(M(\omega)) = |E| - r$이다.

*$D \in \mathscr{B}_{M(\omega)}$라 하자.* $|D| = |E| - r$이고 $B = E - D$로 두면 $|B| = r$이다. $D$의 $\omega_e$들을 나열한 열은 일차독립이고 길이가 $\dim_K W^{\vee}$이므로 $W^{\vee}$의 기저이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)). $c : B \to K$가 $\sum_{e \in B} c(e)v_e = 0_V$라 하고, $D$에서 값을 $0$으로 두어 늘린 함수를 $f \in K^E$라 하면 $f \in W$이다. 모든 $e \in D$에서 $\omega_e(f) = f(e) = 0$이므로 $W^{\vee}$의 모든 원소가 $f$에서 $0$이고, [[dual-space|쌍대공간과 쌍대기저]]의 (4)에 의해 $f = 0$이다. 따라서 $c$의 값은 모두 $0$이고 $B$는 $v$에 관하여 일차독립이다. $|B| = r$이므로 $B \in \mathscr{B}_M$이고 $D = E - B$이다.

$E$ 위의 두 매트로이드 $M(\omega)$와 $M^{*}$는 기저 전체의 집합이 같으므로 같다([[bases-of-a-matroid|매트로이드의 기저]]의 (4)).

**(3)의 증명.** $N = M(v)$이면 (2)에 의해 $N^{*} = M(\omega)$이므로 표현 가능하다. $N^{*}$가 표현 가능하면 이것을 $N^{*}$에 써서 $(N^{*})^{*} = N$이 표현 가능하다([[dual-matroid|쌍대 매트로이드]]의 (2)).
:::

## 예시와 반례

:::example[평면의 세 벡터]
$K = \mathbb{R}$, $E = \{1, 2, 3\}$이고 $v_1 = (1, 0)$, $v_2 = (0, 1)$, $v_3 = (1, 1)$이라 합시다. $M(v) = U_{2,3}$입니다. 일차관계는 $f(1) + f(3) = 0$, $f(2) + f(3) = 0$인 $f$이므로 $W = \{(t, t, -t) : t \in \mathbb{R}\}$은 $1$차원입니다. $\omega_1$, $\omega_2$, $\omega_3$은 $(t, t, -t)$에서 값이 $t$, $t$, $-t$이므로 모두 영이 아니고 서로 평행합니다. $M(\omega) = U_{1,3}$이고 이것은 $U_{2,3}$의 쌍대입니다.
:::

:::example[일차독립인 벡터들]
$E$의 벡터가 모두 함께 일차독립이면 $W = \{0\}$이고 모든 $\omega_e$가 영벡터입니다. $M(v)$는 자유 매트로이드이고 $M(\omega)$는 모든 원소가 고리인 매트로이드입니다. 거꾸로 모든 $v_e$가 $0_V$이면 $W = K^E$이고 $\omega_e$들은 좌표를 읽는 범함수라서 일차독립입니다.
:::

:::counterexample[쌍대의 벡터는 처음과 다른 공간에 있다]
$M(v)$의 벡터는 $V$에, 쌍대의 벡터는 $W^{\vee}$에 있고 두 공간의 차원은 다를 수 있습니다. 위의 첫 예에서 $V$는 $2$차원이고 $W^{\vee}$는 $1$차원입니다. $E - B$의 벡터 $v_e$들이 일차독립이라는 말과 $E - B$의 $\omega_e$들이 일차독립이라는 말은 다른 말입니다. 같은 예에서 $B = \{1\}$로 두면 $\{2, 3\}$은 $v$에 관하여 일차독립이지만 $\omega$에 관하여는 일차종속입니다.
:::

## 확인 질문

:::check[$W$의 차원이 $1$이면 $M(v)$는 어떤 매트로이드인가?]
일차관계가 스칼라배를 빼면 하나뿐이므로 회로가 정확히 하나입니다. $f \in W$, $f \ne 0$을 잡으면 $f(e) \ne 0$인 $e$의 모임이 그 회로이고, 나머지 원소는 모두 쌍대고리입니다.
:::

:::check[파노 매트로이드의 쌍대는 어떤 체 위에서 표현 가능한가?]
(3)에 의해 파노 매트로이드와 같습니다. 곧 정확히 $1 + 1 = 0$인 체 위에서 표현 가능합니다.
:::
