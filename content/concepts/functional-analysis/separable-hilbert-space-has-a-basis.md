---
title: 정규직교 기저의 존재
title_en: Existence of Orthonormal Bases
aliases: [가분 힐베르트 공간의 정규직교 기저, 수열의 그람–슈미트 정규직교화, 가분 힐베르트 공간의 분류, 선택함수와 정규직교 기저, existence of an orthonormal basis, separable Hilbert space, Gram-Schmidt orthonormalization of a sequence, classification of separable Hilbert spaces]
kind: theorem
field: functional-analysis
msc: ["46C05", "42C05", "03E25"]
level: undergrad
summary: 벡터의 수열에서 앞 항들의 생성에 수직인 성분만 남겨 정규직교 집합을 식으로 만들고, 가분 힐베르트 공간에 가산인 정규직교 기저가 있음을 선택 없이 증명한다. 무한차원 가분 힐베르트 공간은 모두 제곱합가능한 수열의 공간과 같다. 정렬된 조밀 부분집합이나 선택함수가 있을 때에도 정규직교 기저가 있음을 보인다.
requires: [normed-space, hilbert-space, orthonormal-family, orthonormal-basis-of-a-hilbert-space, hilbert-space-with-a-basis-is-l2, orthogonal-decomposition-of-a-hilbert-space, separable-normed-space, norms-on-finite-dimensional-spaces, lp-space-on-a-set, gram-schmidt-process, complex-gram-schmidt-process, orthogonal-projection, complex-orthogonal-projection, orthonormal-basis-exists, countably-infinite-set, operations-on-countable-sets, finite-set, well-ordering-principle, well-ordered-set, transfinite-induction, choice-function, zermelo-well-ordering-theorem, dense-subset, injective-surjective-bijective, span-and-independence-over-a-field, normed-space-examples]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "4.1.1, 4.1.2 Theorem (p.9), 4.1.3 Theorem, 4.1.4 Definition, 4.1.5 Lemma (p.10); 6.2.1 (p.24), 6.2.3 Theorem (p.25)"
    checked: original
    note: "4.1.2 의 (i)이 (2), (ii)가 (6), (iii)이 (7), (iv)가 (4)이고, 마지막 문장이 (3)의 거꾸로 방향이다. (4)에서 거리가 1/2 보다 작은 가장 작은 번호를 대응시키는 논법은 출처의 것이다. 4.1.3 은 정렬된 조밀 부분집합이 있을 때이고 (8)에 해당한다. 출처는 초한 재귀로 기저를 만들고, 이 항목은 앞 원소들의 생성의 폐포로 바로 정사영해 재귀를 쓰지 않는다. 6.2.3 은 정규직교 기저가 없는 힐베르트 공간의 예를, 선택 공리가 없는 집합론의 어떤 무모순한 가정 아래에서 만든다."
  - ref: arcozzi-functional-analysis
    loc: "2.2.3.1 Gram-Schmidt algorithm, Theorem 2.5 (pp.47–48), Exercise 2.11 (p.48); 2.2.3.2 The classification of separable Hilbert spaces, Theorem 2.6 (pp.48–49); 2.2.4.1 Existence of o.n.b., Theorem 2.8 (p.49); 2.2.4.2, Corollary 2.3 (p.49); 3.3 The dual of a Banach space, Exercise 3.10 의 (iv) (p.64); 4.5.2.2, Lemma 4.5 의 증명 (p.116)"
    checked: original
    note: "Theorem 2.5 는 조밀한 가산집합에서 앞의 것에 일차종속인 벡터를 먼저 빼고 그람–슈미트 과정을 쓴다. Theorem 2.6 과 Corollary 2.3 이 (3), (4), (5)에 해당한다. Theorem 2.6 의 증명은 정규직교 집합의 원소마다 거리가 √2/2 보다 작은 번호를 대응시키는데, 확인 질문이 묻는 것도 이 거리를 얼마까지 늘릴 수 있는가이다. Exercise 3.10 의 (iv)가 (3)이다. Lemma 4.5 의 증명은 L²[a, b] 가 가분이어서 비가산 정규직교계가 없다는 것을 쓰고, (4)와 같다. Theorem 2.8 은 초른 보조정리로 모든 힐베르트 공간의 정규직교 기저를 얻는다. 이 항목은 (8)에서 H 에 선택함수가 있다는 것을 가정으로 적는다. Exercise 2.11 은 구간 [0, 1] 의 1, x, x² 에 그람–슈미트 과정을 쓰는 문제로, '다항함수의 수열에서 얻는 정규직교 집합'과 구간만 다르고 발상이 같다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/l2Space.lean, Orthonormal.exists_hilbertBasis_extension :626, exists_hilbertBasis :638"
    checked: original
    note: "정규직교 집합을 힐베르트 기저로 늘리는 정리와 힐베르트 기저의 존재이다. 극대 정규직교 집합의 존재에서 얻는다. (8)의 (ii)에서 선택함수의 가정을 뺀 꼴이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "Chapter 5, §3. Orthogonal projection and Gram-Schmidt orthogonalization, 3.1소절 Gram-Schmidt orthogonalization algorithm (pp.131–133), Exercise 3.10 (p.134); Chapter 5, §1. Inner product in Rⁿ and Cⁿ. Inner product spaces., Example 1.2 (p.119)"
    checked: original
    note: "출처의 공간은 유한차원이고 내적은 이 항목처럼 첫째 자리에 대하여 선형이다. 3.1소절의 알고리즘이 (1)에서 처음 몇 항이 일차독립인 경우이고, 출처는 벡터를 단위벡터로 나누는 것을 나중에 한다. Exercise 3.10 은 −1 부터 1 까지의 적분 내적에서 1, t, t², t³ 을 직교화하는 문제이다. 예시 '다항함수의 수열에서 얻는 정규직교 집합'과 발상이 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라 $\mathbb{K}$, 내적공간과 급수의 합은 [[normed-space|노름공간]]의 것이고, 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. 정규직교 집합과 유니터리 사상의 뜻은 [[orthonormal-family|정규직교 집합과 순서 없는 합]], 정규직교 기저는 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]], $\operatorname{span}_{\mathbb{K}} S$와 $\operatorname{proj}_M$은 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 것이다. 가분은 [[separable-normed-space|가분 거리공간과 가분 노름공간]], 가산과 가산 무한은 [[countably-infinite-set|가산 무한 집합]]의 것이고, 무한차원은 유한차원이 아니라는 뜻이다.

**수열이 정하는 정규직교 집합.** $V$가 $\mathbb{K}$ 위의 내적공간이고 $s : \mathbb{N} \to V$가 수열이라 하자. $n \ge 0$인 정수마다 $L_n = \operatorname{span}_{\mathbb{K}} \{s(k) : 1 \le k \le n\}$으로 둔다. $L_0 = \{0_V\}$이고 모든 $L_n$은 유한차원이다. 자연수 $n$마다
$$
y_n = s(n) - \operatorname{proj}_{L_{n-1}} s(n)
$$
으로 두고, $N_s = \{n \in \mathbb{N} : y_n \ne 0_V\}$, $u_n = \lVert y_n \rVert^{-1} y_n$($n \in N_s$)이라 하자. $V$의 부분집합
$$
E_s = \{u_n : n \in N_s\}
$$
를 $s$가 정하는 정규직교 집합이라 한다. $E_s$는 $s$에서 식으로 정해지고, 무엇을 고르지 않는다.

1. (수열의 정규직교화) 위에서
   - (i) $E_s$는 $V$의 정규직교 집합이고, $n$을 $u_n$으로 보내는 함수 $N_s \to E_s$는 전단사이다. 따라서 $E_s$는 가산이다.
   - (ii) $n \in N_s$인 것은 정확히 $s(n) \notin L_{n-1}$일 때이다. 모든 $n \ge 0$에서 $\operatorname{span}_{\mathbb{K}} \{u_k : k \in N_s,\ k \le n\} = L_n$이고, 따라서 $\operatorname{span}_{\mathbb{K}} E_s = \operatorname{span}_{\mathbb{K}} s(\mathbb{N})$이다.
   - (iii) $s(1), \dots, s(r)$이 일차독립이면 $1, \dots, r$은 모두 $N_s$의 원소이고, $u_1, \dots, u_r$은 이 열에 그람–슈미트 과정을 쓴 결과인 정규직교 열이다([[gram-schmidt-process|그람–슈미트 과정]]의 (2), [[complex-gram-schmidt-process|복소 그람–슈미트 과정]]의 (2)).
2. (가분 힐베르트 공간의 정규직교 기저) $H$가 힐베르트 공간이고 $s$가 $H$의 수열이며 $\operatorname{span}_{\mathbb{K}} s(\mathbb{N})$이 $H$에서 조밀하면 $E_s$는 $H$의 정규직교 기저이다. 특히 $s$가 조밀한 수열이면 그렇고, 가분 힐베르트 공간에는 가산인 정규직교 기저가 있다.
3. (거꾸로) 힐베르트 공간 $H$가 가분인 것은 정확히 $H$에 가산인 정규직교 기저가 있을 때이다.
4. (정규직교 집합의 크기) $H$가 가분 힐베르트 공간이면 $H$의 모든 정규직교 집합은 가산이다. $H$가 가분이고 무한차원이면 $H$의 모든 정규직교 기저는 가산 무한이다. $\dim_{\mathbb{K}} H = d$이면 $H$의 모든 정규직교 기저는 원소가 $d$개이다.
5. (무한차원 가분 힐베르트 공간은 하나뿐이다) $H$가 무한차원인 가분 힐베르트 공간이라 하자. 전단사 $a : \mathbb{N} \to E$가 있는 정규직교 기저 $E$가 있고, 그런 $a$마다 모든 $x \in H$에서
   $$
   \begin{gathered}
   x = \sum_{n=1}^{\infty} \langle x, a(n) \rangle\, a(n), \\
   \lVert x \rVert^2 = \sum_{n=1}^{\infty} |\langle x, a(n) \rangle|^2
   \end{gathered}
   $$
   이다. $H$에서 $\ell^2(\mathbb{N})$으로 가는 전사인 유니터리 사상이 있고, 따라서 $\mathbb{K}$ 위의 두 무한차원 가분 힐베르트 공간 사이에는 전사인 유니터리 사상이 있다.
6. (닫힌 부분공간) $H$가 힐베르트 공간, $M$이 닫힌 부분공간이고 $s$가 $H$의 수열이며 $\operatorname{span}_{\mathbb{K}} s(\mathbb{N})$이 $H$에서 조밀하다고 하자. $t(n) = \operatorname{proj}_M s(n)$인 수열 $t$가 정하는 $E_t$는 $M$의 정규직교 기저이다.
7. (늘리기) $H$가 가분 힐베르트 공간이고 $E$가 $H$의 정규직교 집합이면 $E \subseteq E'$인 $H$의 정규직교 기저 $E'$이 있다.
8. (정렬할 수 있을 때와 선택함수가 있을 때) $H$가 힐베르트 공간이라 하자. 가분이라고 가정하지 않는다.
   - (i) $D \subseteq H$이고 $\operatorname{span}_{\mathbb{K}} D$가 $H$에서 조밀하며 $\preceq$가 $D$ 위의 [[well-ordered-set|정렬 순서]]라 하자. $d \in D$마다 $M_d$를 $\operatorname{span}_{\mathbb{K}} \{d' \in D : d' \prec d\}$의 폐포라 하고 $y_d = d - \operatorname{proj}_{M_d} d$로 두면, $\{\lVert y_d \rVert^{-1} y_d : d \in D,\ y_d \ne 0_H\}$는 $H$의 정규직교 기저이다.
   - (ii) $H$에 [[choice-function|선택함수]]가 있으면 $H$에 정규직교 기저가 있고, 모든 정규직교 집합 $E \subseteq H$에 대하여 $E \subseteq E'$인 $H$의 정규직교 기저 $E'$이 있다.
:::

:::english
The scalars $\mathbb{K}$, inner product spaces and sums of series are as in the entry on normed spaces, and Hilbert spaces are as in the entry on Hilbert spaces. Orthonormal sets and the meaning of unitary maps are as in the entry on orthonormal sets and unordered sums, orthonormal bases are as in the entry on orthonormal bases of a Hilbert space, and $\operatorname{span}_{\mathbb{K}} S$ and $\operatorname{proj}_M$ are as in the entry on orthogonal decomposition of a Hilbert space. Separability is as in the entry on separable metric spaces and separable normed spaces, and countable and countably infinite sets are as in the entry on countably infinite sets. Infinite-dimensional means not finite-dimensional.

**The orthonormal set determined by a sequence.** Let $V$ be an inner product space over $\mathbb{K}$ and $s : \mathbb{N} \to V$ a sequence. For each integer $n \ge 0$ put $L_n = \operatorname{span}_{\mathbb{K}} \{s(k) : 1 \le k \le n\}$. Then $L_0 = \{0_V\}$ and every $L_n$ is finite-dimensional. For each positive integer $n$ put
$$
y_n = s(n) - \operatorname{proj}_{L_{n-1}} s(n),
$$
and let $N_s = \{n \in \mathbb{N} : y_n \ne 0_V\}$ and $u_n = \lVert y_n \rVert^{-1} y_n$ for $n \in N_s$. The subset
$$
E_s = \{u_n : n \in N_s\}
$$
of $V$ is called the orthonormal set determined by $s$. It is given by a formula in $s$, and nothing is chosen.

1. (Orthonormalizing a sequence) In the above,
   - (i) $E_s$ is an orthonormal set in $V$, and the function $N_s \to E_s$ sending $n$ to $u_n$ is a bijection. Hence $E_s$ is countable.
   - (ii) $n \in N_s$ exactly when $s(n) \notin L_{n-1}$. For all $n \ge 0$ we have $\operatorname{span}_{\mathbb{K}} \{u_k : k \in N_s,\ k \le n\} = L_n$, and hence $\operatorname{span}_{\mathbb{K}} E_s = \operatorname{span}_{\mathbb{K}} s(\mathbb{N})$.
   - (iii) If $s(1), \dots, s(r)$ are linearly independent, then $1, \dots, r$ all belong to $N_s$, and $u_1, \dots, u_r$ is the orthonormal list resulting from the Gram–Schmidt process applied to this list, as in (2) of the entries on the Gram–Schmidt process and the complex Gram–Schmidt process.
2. (Orthonormal bases of separable Hilbert spaces) If $H$ is a Hilbert space, $s$ is a sequence in $H$ and $\operatorname{span}_{\mathbb{K}} s(\mathbb{N})$ is dense in $H$, then $E_s$ is an orthonormal basis of $H$. In particular this holds if $s$ is a dense sequence, so a separable Hilbert space has a countable orthonormal basis.
3. (Conversely) A Hilbert space $H$ is separable exactly when it has a countable orthonormal basis.
4. (Sizes of orthonormal sets) If $H$ is a separable Hilbert space, then every orthonormal set in $H$ is countable. If $H$ is separable and infinite-dimensional, then every orthonormal basis of $H$ is countably infinite. If $\dim_{\mathbb{K}} H = d$, then every orthonormal basis of $H$ has $d$ elements.
5. (There is only one infinite-dimensional separable Hilbert space) Let $H$ be an infinite-dimensional separable Hilbert space. There is an orthonormal basis $E$ with a bijection $a : \mathbb{N} \to E$, and for each such $a$ and all $x \in H$
   $$
   \begin{gathered}
   x = \sum_{n=1}^{\infty} \langle x, a(n) \rangle\, a(n), \\
   \lVert x \rVert^2 = \sum_{n=1}^{\infty} |\langle x, a(n) \rangle|^2.
   \end{gathered}
   $$
   There is a surjective unitary map from $H$ to $\ell^2(\mathbb{N})$, and hence there is a surjective unitary map between any two infinite-dimensional separable Hilbert spaces over $\mathbb{K}$.
6. (Closed subspaces) Let $H$ be a Hilbert space, $M$ a closed subspace and $s$ a sequence in $H$ such that $\operatorname{span}_{\mathbb{K}} s(\mathbb{N})$ is dense in $H$. If $t$ is the sequence $t(n) = \operatorname{proj}_M s(n)$, then $E_t$ is an orthonormal basis of $M$.
7. (Extension) If $H$ is a separable Hilbert space and $E$ is an orthonormal set in $H$, then there is an orthonormal basis $E'$ of $H$ with $E \subseteq E'$.
8. (When a well-order or a choice function is available) Let $H$ be a Hilbert space, not assumed separable.
   - (i) Let $D \subseteq H$ be such that $\operatorname{span}_{\mathbb{K}} D$ is dense in $H$, and let $\preceq$ be a well-order on $D$. For $d \in D$ let $M_d$ be the closure of $\operatorname{span}_{\mathbb{K}} \{d' \in D : d' \prec d\}$ and put $y_d = d - \operatorname{proj}_{M_d} d$. Then $\{\lVert y_d \rVert^{-1} y_d : d \in D,\ y_d \ne 0_H\}$ is an orthonormal basis of $H$.
   - (ii) If $H$ has a choice function, then $H$ has an orthonormal basis, and for every orthonormal set $E \subseteq H$ there is an orthonormal basis $E'$ of $H$ with $E \subseteq E'$.
:::

## 직관

벡터를 한 줄로 세워 놓고 차례로 봅니다. 새 벡터에서 앞의 벡터들로 만들 수 있는 부분을 덜어 내면, 남는 것은 앞의 모든 것과 수직입니다. 남는 것이 없으면 그 벡터는 새 방향을 주지 않으므로 넘어가고, 남는 것이 있으면 길이를 $1$로 맞추어 새 축으로 삼습니다. 벡터들이 공간을 가깝게 채우고 있었다면, 이렇게 얻은 축으로도 공간을 가깝게 채울 수 있습니다.

보통 이 과정은 앞에서 만든 축을 써서 다음 축을 만드는 되풀이로 설명합니다. 여기서는 앞의 벡터들이 만드는 부분공간으로의 수선의 발을 바로 쓰므로, 몇 번째 축이든 식 하나로 적힙니다. 그래서 고르는 일도, 앞 단계의 결과를 기다리는 일도 없습니다.

(5)는 뜻밖의 결론을 줍니다. 무한차원이고 가분인 힐베르트 공간은 어디서 왔든 길이와 각도까지 $\ell^2(\mathbb{N})$과 똑같습니다.

(8)은 벡터를 자연수로 한 줄 세울 수 없을 때입니다. 정렬 순서로 세울 수만 있으면 같은 식이 그대로 통합니다. 이 사이트는 모든 집합을 그렇게 세울 수 있다는 것을 받아들이지 않으므로, 세울 수 있다는 것을 가정으로 적습니다. 출처로 삼은 논문은 선택 공리가 없는 집합론에서 정규직교 기저가 없는 힐베르트 공간이 있을 수 있음을 보입니다.

## 증명

:::idea
$y_n$은 $L_n$의 원소이고 $L_{n-1}$과 직교한다. 번호가 다른 두 $y$ 가운데 앞의 것은 뒤의 것이 직교하는 부분공간에 든다. 생성이 변하지 않으므로 조밀성도 그대로이다.
:::

:::hint
(4)에서는 조밀한 수열 $s$를 잡고, 정규직교 집합의 원소 $u$마다 $\lVert s(n) - u \rVert < \frac{1}{2}$인 가장 작은 $n$을 보라. 정규직교 집합의 두 원소는 거리가 $\sqrt{2}$이다.
:::

:::hint
(7)에서는 $\operatorname{span}_{\mathbb{K}} E$의 폐포의 직교 여공간에 (6)을 쓰라.
:::

:::hint
(8)의 (i)에서는 만든 집합의 생성의 폐포 $M$에 대하여 $d \in M$임을 초한 귀납법으로 보이라.
:::

:::proof
**(1).** 유한차원 부분공간으로의 직교사영은 있다([[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (4), 복소 그람–슈미트 과정의 (8)). $\operatorname{proj}_{L_{n-1}} s(n) \in L_{n-1}$이므로 $y_n \in L_n$이고, $y_n$은 $L_{n-1}$의 모든 원소와 직교한다. $y_n = 0_V$인 것은 정확히 $s(n) = \operatorname{proj}_{L_{n-1}} s(n)$일 때, 곧 $s(n) \in L_{n-1}$일 때이다.

$m, n \in N_s$이고 $m < n$이라 하자. $u_m \in L_m \subseteq L_{n-1}$이므로 $\langle u_n, u_m \rangle = 0$이다. $\lVert u_n \rVert = 1$이므로 $E_s$는 정규직교 집합이고, $m \ne n$이면 $u_m \ne u_n$이므로 $N_s \to E_s$는 전단사이다. $N_s$는 $\mathbb{N}$의 부분집합이므로 [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (1)과 (2)에 의해 $E_s$는 가산이다.

생성의 등식을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 둘 다 $\{0_V\}$이다. $n - 1$에서 성립한다고 하자. $n \notin N_s$이면 $s(n) \in L_{n-1}$이므로 $L_n = L_{n-1}$이고 왼쪽도 변하지 않는다. $n \in N_s$이면 $s(n) = \lVert y_n \rVert u_n + \operatorname{proj}_{L_{n-1}} s(n)$이므로 $L_{n-1}$과 $u_n$이 함께 생성하는 부분공간은 $L_n$이다. $\operatorname{span}_{\mathbb{K}} s(\mathbb{N})$의 원소는 모두 어떤 $L_n$에 들고 $E_s$의 생성도 마찬가지이므로 마지막 등식이 나온다.

$s(1), \dots, s(r)$이 일차독립이면 $n \le r$일 때 $s(n) \notin L_{n-1}$이므로 $n \in N_s$이다. 그람–슈미트 과정의 (1)에서 $k + 1$번째 벡터는 $x_{k+1}$에서 앞의 $k$개의 생성으로의 직교사영을 뺀 것이므로 $y_{k+1}$이고, 정규화하면 $u_{k+1}$이다.

**(2).** (1)의 (ii)에 의해 $\operatorname{span}_{\mathbb{K}} E_s$는 조밀하다. 조밀한 수열의 값은 생성에 들므로 둘째 문장이 나온다. 가분 힐베르트 공간에는 조밀한 수열이 있다.

**(3).** 한 방향은 (2)이다. $E$가 가산인 정규직교 기저라 하자. $E = \emptyset$이면 $H = \{0_H\}$는 가분이다. $E \ne \emptyset$이면 값 전체의 집합이 $E$인 수열 $v : \mathbb{N} \to H$가 있다. $E$가 유한집합 $\{b_1, \dots, b_r\}$이면 $n \le r$일 때 $v(n) = b_n$, $n > r$일 때 $v(n) = b_r$로 두고, 가산 무한이면 전단사를 쓴다. $\operatorname{span}_{\mathbb{K}} E$가 조밀하므로 $v$는 가분 거리공간과 가분 노름공간의 (7)의 조건을 만족하고 $H$는 가분이다.

**(4).** $s$를 $H$의 조밀한 수열, $E$를 정규직교 집합이라 하자. $u \in E$마다 $\lVert s(n) - u \rVert < \frac{1}{2}$인 자연수 $n$이 있고, 그 가운데 가장 작은 것을 $n(u)$라 하자. $n(u) = n(v)$이면 $\lVert u - v \rVert < 1 < \sqrt{2}$이므로 정규직교 집합과 순서 없는 합의 (2)의 (ii)에 의해 $u = v$이다. 따라서 $E$에서 $\mathbb{N}$으로 가는 단사가 있고 $E$는 가산이다. 정규직교 기저가 유한집합이면 $H$는 유한차원이고, 유한차원이면 정규직교 기저의 원소는 $d$개이다(힐베르트 공간의 정규직교 기저의 (4)의 (ii)). 그래서 무한차원이면 가산이고 유한집합이 아니므로 가산 무한이다.

**(5).** (2)와 (4)에 의해 가산 무한인 정규직교 기저 $E$와 전단사 $a : \mathbb{N} \to E$가 있다. 첫 식은 힐베르트 공간의 정규직교 기저의 (1)의 (d)에 정규직교 집합과 순서 없는 합의 (1)의 (iv)를 쓴 것이고, 둘째 식은 그 (e)에 같은 것을 쓴 것이다. 유니터리 사상은 [[hilbert-space-with-a-basis-is-l2|정규직교 기저가 있는 힐베르트 공간과 제곱합가능한 함수의 공간]]의 (2)의 (ii)가 준다. 두 공간 $H$, $H'$에서는 $H$에서 $\ell^2(\mathbb{N})$으로 가는 사상과, $H'$에서 $\ell^2(\mathbb{N})$으로 가는 사상의 역함수를 합성한다.

**(6).** $\operatorname{proj}_M : H \to M$은 연속인 선형 전사이므로 조밀한 집합 $\operatorname{span}_{\mathbb{K}} s(\mathbb{N})$의 상은 $M$에서 조밀하다. 그 상은 $\operatorname{span}_{\mathbb{K}} t(\mathbb{N})$이다. $M$은 힐베르트 공간이므로 (2)를 쓴다.

**(7).** $M$을 $\operatorname{span}_{\mathbb{K}} E$의 폐포라 하자. $E$는 $M$의 정규직교 기저이다(힐베르트 공간의 정규직교 기저의 (5)). $M^\perp$는 닫힌 부분공간이므로 (6)에 의해 정규직교 기저 $E_1$이 있고, 같은 (5)에 의해 $E \cup E_1$은 $H$의 정규직교 기저이다.

**(8).** (i) $M_d$는 닫힌 부분공간이므로 $y_d$가 정해지고 $y_d \in M_d^\perp$이다. $d' \prec d$라 하자. $M_{d'} \subseteq M_d$이고 $d' \in M_d$이므로 $y_{d'} \in M_d$이고 $\langle y_d, y_{d'} \rangle = 0$이다. $\preceq$는 전순서이므로 서로 다른 두 원소에서 나온 $y$는 언제나 직교하고, 정규화한 벡터 전체 $E$는 정규직교 집합이다. $M$을 $\operatorname{span}_{\mathbb{K}} E$의 폐포라 하자. $d \in D$이고 $d' \prec d$인 모든 $d'$이 $M$에 든다고 하면 $M_d \subseteq M$이고 $y_d \in M$이므로 $d = y_d + \operatorname{proj}_{M_d} d \in M$이다. [[transfinite-induction|초한 귀납법]]의 (1)에 의해 $D \subseteq M$이고, $\operatorname{span}_{\mathbb{K}} D$가 조밀하므로 $M = H$이다.

(ii) [[zermelo-well-ordering-theorem|체르멜로의 정렬 정리]]의 (1)에 의해 $H$ 위의 정렬 순서가 있다. $D = H$로 두고 (i)을 쓰면 정규직교 기저가 나온다. $E$가 정규직교 집합이면 $M$을 $\operatorname{span}_{\mathbb{K}} E$의 폐포라 하자. $M^\perp$에 $H$의 정렬 순서를 제한한 것은 정렬 순서이므로([[well-ordered-set|정렬집합]]의 (4)) (i)에 의해 힐베르트 공간 $M^\perp$에 정규직교 기저 $E_1$이 있다. (7)에서처럼 $E \cup E_1$이 $H$의 정규직교 기저이다.
:::

## 예시와 반례

:::example[다항함수의 수열에서 얻는 정규직교 집합]
$V = C([-1, 1], \mathbb{K})$에 내적 $\langle f, g \rangle = \int_{-1}^{1} f \overline{g}$를 주고([[normed-space-examples|노름공간의 예]]) $s(n)$을 $t^{n-1}$을 값으로 갖는 함수라 합시다. 처음 세 $y_n$은 $1$, $t$, $t^2 - \frac{1}{3}$이고 노름의 제곱은 $2$, $\frac{2}{3}$, $\frac{8}{45}$입니다. 그래서
$$
\begin{gathered}
u_1(t) = \frac{1}{\sqrt{2}}, \qquad u_2(t) = \sqrt{\frac{3}{2}}\, t, \\
u_3(t) = \sqrt{\frac{45}{8}} \Bigl(t^2 - \frac{1}{3}\Bigr)
\end{gathered}
$$
입니다. $s$의 모든 유한 부분이 일차독립이므로 $N_s = \mathbb{N}$입니다.
:::

:::example[새 방향을 주지 않는 항이 있는 수열]
$\ell^2(\mathbb{N})$에서 $s(1) = 0$, $s(2) = e_1 + e_2$, $s(3) = 2e_1 + 2e_2$, $s(4) = e_1$이고 $n \ge 5$이면 $s(n) = e_{n-2}$라 합시다. $y_1 = 0$, $y_3 = 0$이고 $y_4 = \frac{1}{2}(e_1 - e_2)$이므로 $N_s$는 $1$과 $3$을 뺀 자연수 전체입니다. $E_s$는 $\frac{1}{\sqrt{2}}(e_1 + e_2)$, $\frac{1}{\sqrt{2}}(e_1 - e_2)$, $e_3, e_4, \dots$로 이루어진 정규직교 기저입니다.
:::

:::counterexample[가분이 아닌 힐베르트 공간의 비가산 정규직교 기저]
$\ell^2(\mathbb{R})$의 표준 정규직교 기저 $\{e_s : s \in \mathbb{R}\}$는 $\mathbb{R}$과 짝지어지므로 가산이 아닙니다. (4)에 의해 $\ell^2(\mathbb{R})$은 가분이 아닙니다. 가분이 아니어도 정규직교 기저는 있을 수 있습니다.
:::

:::counterexample[수열의 순서를 바꾸면 달라지는 정규직교 집합]
$\mathbb{K}^2$에서 $s = (e_1, e_1 + e_2, 0, 0, \dots)$이면 $E_s = \{e_1, e_2\}$입니다. 앞의 두 항을 바꾼 수열 $s'$에서는
$$
E_{s'} = \Bigl\{\frac{1}{\sqrt{2}}(e_1 + e_2),\ \frac{1}{\sqrt{2}}(e_1 - e_2)\Bigr\}
$$
입니다. $E_s$는 값의 집합 $s(\mathbb{N})$이 아니라 수열 $s$로 정해집니다.
:::

## 확인 질문

:::check[모든 항이 $0_V$인 수열 $s$에서 $E_s$는 무엇인가?]
모든 $L_n$이 $\{0_V\}$이고 $y_n = 0_V$이므로 $N_s = \emptyset$이고 $E_s = \emptyset$입니다. $V = \{0_V\}$이면 이것이 정규직교 기저입니다.
:::

:::check[(4)에서 거리를 $\frac{1}{2}$ 대신 $1$보다 작게 잡아도 되는가?]
그대로는 안 됩니다. $\lVert s(n) - u \rVert < 1$이고 $\lVert s(n) - v \rVert < 1$이면 $\lVert u - v \rVert < 2$까지만 알 수 있어 $\sqrt{2}$와 어긋나지 않습니다. 실제로 $\frac{1}{2}(u + v)$는 $u$, $v$와의 거리가 모두 $\frac{\sqrt{2}}{2} < 1$입니다. $1$ 대신 $\frac{\sqrt{2}}{2}$로 바꾸어 거리가 그보다 작다고 하면 $\lVert u - v \rVert < \sqrt{2}$가 되어 같은 논법이 통합니다.
:::
