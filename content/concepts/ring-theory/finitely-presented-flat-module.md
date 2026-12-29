---
title: 유한 표시 평탄 가군은 사영
title_en: Finitely Presented Flat Modules Are Projective
aliases: [유한 표시 평탄 가군, 유한 표시이고 평탄하면 사영, finitely presented flat module, finitely presented flat implies projective]
kind: theorem
field: ring-theory
msc: ["13C11", "13C10"]
level: undergrad
summary: "유한 표시 가군에서는 평탄한 것과 사영인 것이 같다. 항등함수가 길이가 유한한 기저가 있는 자유 가군을 거쳐 가기 때문이다. 극대 조건을 갖는 환에서는 유한생성 가군에서 같다. 쌍대 가군과의 텐서곱에서 준동형의 가군으로 가는 자연스러운 준동형이 언제 동형인지도 정한다."
requires: [integers-modulo-n, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, direct-sum-of-modules, maximal-condition-on-submodules, free-module-on-a-set, module-of-homomorphisms, finitely-presented-module, exact-sequence-of-modules, five-lemma, left-exactness-of-hom, finitely-generated-projective-module, projective-modules-and-idempotent-matrices, tensor-product-of-modules, tensor-product-of-module-homomorphisms, tensor-product-of-free-modules, flat-module, equational-criterion-for-flatness]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Finite projective modules 절, Lemma 00NX 의 (1)과 (2), algebra.tex:19038–19179; Lemma 0DVB, algebra.tex:19361–19381"
    checked: original
    note: "앞 보조정리의 (1) ⇔ (2)가 이 항목의 (1)이다. 출처는 여러 조건을 국소적으로 자유인 가군을 거쳐 한꺼번에 잇고, 여기서는 방정식 판정으로 곧바로 증명한다. 뒤 보조정리에서 N 을 환으로 두면 (3)의 (ii)이고, 출처는 국소화해서 자유 가군의 경우로 줄인다. 여기서는 쌍대기저 쌍으로 역함수를 적는다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "5장 2절, 준동형 θ 의 정의와 Theorem 2.1, p.247–248; 5장 5절, Proposition 5.4, p.262; 8장 1절, Theorem 1.4, p.448"
    checked: original
    note: "Theorem 1.4 가 (1)과 같은 진술이다. 증명도 항등함수가 길이가 유한한 기저가 있는 자유 가군을 거친다는 데서 얻는다. 5장의 θ 가 (3)의 준동형이고, Theorem 2.1 의 (a)와 (b3)이 같다는 것이 (3)의 (iv), Proposition 5.4 의 1 이 (3)의 (ii)이다. 출처의 1 은 둘째 가군이 유한생성 사영인 경우도 함께 적는다."
  - ref: mathlib4-modules
    loc: "Mathlib/RingTheory/Flat/EquationalCriterion.lean:284–287"
    checked: original
    note: "정리 projective_of_finitePresentation 이 (1)의 평탄 ⇒ 사영이다. 항등함수에 exists_factorization_of_finitePresentation 을 쓰는 같은 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이라 하자. $R$-준동형, 동형사상, 항등함수 $i_P$는 [[module-homomorphism|가군 준동형]]의 것, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 유한 표시는 [[finitely-presented-module|유한 표시 가군]]의 것이다. 사영 가군은 [[finitely-generated-projective-module|유한생성 사영 가군]]의 것이고 늘 유한생성이다. 평탄하다는 말은 [[flat-module|평탄 가군]]의 것이다. $\operatorname{ModHom}_R$과 쌍대 가군 $P^\vee = \operatorname{ModHom}_R(P, R)$, $\varphi^*$, $\psi_*$, $\varphi^\vee$는 [[module-of-homomorphisms|준동형의 가군]]의 것이고, 텐서곱과 준동형의 텐서곱은 [[tensor-product-of-modules|가군의 텐서곱]]과 [[tensor-product-of-module-homomorphisms|준동형의 텐서곱]]의 것이다.

$R$-가군 $P$, $M$에 대하여
$$
\tau_{P,M} : P^\vee \otimes_R M \to \operatorname{ModHom}_R(P, M)
$$
은 모든 $f \in P^\vee$, $y \in M$에서 $f \otimes y$를, $x$를 $f(x)\,y$로 보내는 준동형 $P \to M$으로 보내는 하나뿐인 $R$-준동형이다([[tensor-product-of-free-modules|자유 가군의 텐서곱]]의 (4)).

다음이 성립한다.

1. (유한 표시 가군) $R$-가군 $P$가 사영 가군인 것은 정확히 $P$가 유한 표시이고 평탄할 때이다. 곧 유한 표시 가군에서는 평탄한 것과 사영인 것이 같다.
2. (극대 조건) $R$가 [[maximal-condition-on-submodules|극대 조건]]을 갖고 $P$가 유한생성 $R$-가군이면, $P$가 평탄한 것은 정확히 사영 가군일 때이다.
3. (쌍대 가군과의 텐서곱) $P$와 $M$이 $R$-가군이라 하자.
   - (i) (자연성) $\varphi : P' \to P$와 $\psi : M \to M'$이 $R$-준동형이면
     $$
     \begin{aligned}
     \tau_{P',M} \circ (\varphi^\vee \otimes i_M) &= \varphi^* \circ \tau_{P,M}, \\
     \tau_{P,M'} \circ (i_{P^\vee} \otimes \psi) &= \psi_* \circ \tau_{P,M}
     \end{aligned}
     $$
     이다.
   - (ii) $P$가 사영 가군이면 $\tau_{P,M}$은 동형사상이다. $x_1, \dots, x_n$과 $f_1, \dots, f_n$이 $P$의 [[projective-modules-and-idempotent-matrices|쌍대기저 쌍]]이면, 역함수는 $\alpha$를 $\sum_{k=1}^{n} f_k \otimes \alpha(x_k)$로 보낸다.
   - (iii) $P$가 유한 표시이고 $M$이 평탄하면 $\tau_{P,M}$은 동형사상이다.
   - (iv) $P$가 사영 가군인 것은 정확히 $i_P$가 $\tau_{P,P}$의 상에 속할 때이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules. $R$-homomorphisms, isomorphisms and the identity function $i_P$ are those of module homomorphisms, finite generation is that of generated submodules and finitely generated modules, and finite presentation is that of finitely presented modules. Projective modules are those of finitely generated projective modules and are always finitely generated. Flatness is that of flat modules. $\operatorname{ModHom}_R$, the dual module $P^\vee = \operatorname{ModHom}_R(P, R)$, $\varphi^*$, $\psi_*$ and $\varphi^\vee$ are those of modules of homomorphisms, and tensor products and tensor products of homomorphisms are those of the tensor product of modules and the tensor product of module homomorphisms.

For $R$-modules $P$, $M$,
$$
\tau_{P,M} : P^\vee \otimes_R M \to \operatorname{ModHom}_R(P, M)
$$
is the only $R$-homomorphism sending, for all $f \in P^\vee$, $y \in M$, the element $f \otimes y$ to the homomorphism $P \to M$ that sends $x$ to $f(x)\,y$ ((4) of tensor products of free modules).

The following hold.

1. (Finitely presented modules) An $R$-module $P$ is projective if and only if $P$ is finitely presented and flat. That is, for finitely presented modules flatness and projectivity are the same.
2. (Maximal condition) If $R$ satisfies the maximal condition and $P$ is a finitely generated $R$-module, then $P$ is flat if and only if it is projective.
3. (Tensor product with the dual module) Let $P$ and $M$ be $R$-modules.
   - (i) (Naturality) If $\varphi : P' \to P$ and $\psi : M \to M'$ are $R$-homomorphisms, then
     $$
     \begin{aligned}
     \tau_{P',M} \circ (\varphi^\vee \otimes i_M) &= \varphi^* \circ \tau_{P,M}, \\
     \tau_{P,M'} \circ (i_{P^\vee} \otimes \psi) &= \psi_* \circ \tau_{P,M}.
     \end{aligned}
     $$
   - (ii) If $P$ is projective, $\tau_{P,M}$ is an isomorphism. If $x_1, \dots, x_n$ and $f_1, \dots, f_n$ form a dual basis pair of $P$, the inverse sends $\alpha$ to $\sum_{k=1}^{n} f_k \otimes \alpha(x_k)$.
   - (iii) If $P$ is finitely presented and $M$ is flat, $\tau_{P,M}$ is an isomorphism.
   - (iv) $P$ is projective if and only if $i_P$ belongs to the image of $\tau_{P,P}$.
:::

## 직관

사영 가군은 늘 평탄합니다. 거꾸로 평탄 가군이 언제 사영 가군인지가 문제입니다. 사영 가군은 $R^n$에 끼워 넣었다가 되돌아올 수 있는 가군입니다. 곧 항등함수 $i_P$가 $P \to R^n \to P$로 나뉩니다.

[[equational-criterion-for-flatness|평탄성의 방정식 판정]]은 유한 표시 가군에서 평탄 가군으로 가는 준동형이 모두 어떤 $R^k$를 거쳐 간다고 말합니다. $P$가 유한 표시이면서 평탄하면 $P$는 이 정리에서 출발점도 되고 도착점도 됩니다. 그러므로 $P$에서 $P$로 가는 항등함수에 이 정리를 쓸 수 있습니다.

(3)은 같은 일을 다른 쪽에서 봅니다. $\sum_k f_k \otimes y_k$가 주는 준동형은 $x$를 $\sum_k f_k(x)\,y_k$로 보내므로 $R^n$을 거쳐 갑니다. 그래서 $\tau_{P,M}$의 상은 길이가 유한한 기저가 있는 자유 가군을 거쳐 가는 준동형 전체입니다. $P$가 유한 표시이고 $M$이 평탄하면 이것이 $\operatorname{ModHom}_R(P, M)$ 전부입니다.

## 증명

:::idea
(1)은 항등함수에 방정식 판정을 쓴다. (3)의 (iii)은 $P$의 제시에 쌍대를 취한 뒤 $M$을 텐서곱한 열과, $M$으로의 준동형을 취한 열을 다섯 보조정리로 비교한다.
:::

:::hint
$i_P : P \to P$에서 앞의 $P$는 유한 표시 가군으로, 뒤의 $P$는 평탄 가군으로 보라.
:::

:::hint
$P = R^m$이면 $\tau_{P,M}$은 이미 동형사상이다. $R^n \to R^m \to P \to 0$에서 $P^\vee$는 무엇의 핵인가?
:::

:::proof
**(1)** $P$가 사영 가군이면 유한생성 사영 가군의 (5)의 (i)에 의해 유한 표시이고, 평탄 가군의 (3)에 의해 평탄하다.

거꾸로 $P$가 유한 표시이고 평탄하다고 하자. [[equational-criterion-for-flatness|평탄성의 방정식 판정]]의 (5)를 평탄 가군 $P$와 유한 표시 가군 $P$, 준동형 $i_P : P \to P$에 쓰면, 자연수 $k$와 $R$-준동형 $\beta : P \to R^k$, $\gamma : R^k \to P$가 있어 $\gamma \circ \beta = i_P$이다. 이것은 유한생성 사영 가군의 (1)의 (iv)이므로 $P$는 사영 가군이다.

**(2)** 유한 표시 가군의 (6)의 (iii)에 의해 $R$가 극대 조건을 가지면 유한생성 $R$-가군은 유한 표시이다. (1)에서 나온다.

**(3)** (i) 준동형이 같은 것은 순수 텐서 $f \otimes y$에서 보면 된다. $f \in P^\vee$, $y \in M$, $x' \in P'$이면 $\varphi^\vee(f) = f \circ \varphi$이므로 첫 등식의 왼쪽은 $x'$을 $f(\varphi(x'))\,y$로 보내고, 오른쪽도 $\tau_{P,M}(f \otimes y)$의 $\varphi(x')$에서의 값 $f(\varphi(x'))\,y$로 보낸다. $x \in P$이면 둘째 등식의 왼쪽은 $x$를 $f(x)\,\psi(y)$로, 오른쪽은 $\psi(f(x)\,y) = f(x)\,\psi(y)$로 보낸다.

(ii) $P$가 사영 가군이면 사영 가군과 멱등행렬의 (1)의 (i)에 의해 쌍대기저 쌍 $x_1, \dots, x_n$과 $f_1, \dots, f_n$이 있다. $\alpha$를 $\sum_{k=1}^{n} f_k \otimes \alpha(x_k)$로 보내는 함수 $\sigma : \operatorname{ModHom}_R(P, M) \to P^\vee \otimes_R M$은 $R$-준동형이다. $\alpha \in \operatorname{ModHom}_R(P, M)$이고 $x \in P$이면 같은 항목의 (1)의 (ii)에 의해
$$
\begin{aligned}
\tau_{P,M}(\sigma(\alpha))(x) &= \sum_{k=1}^{n} f_k(x)\,\alpha(x_k) \\
&= \alpha(x)
\end{aligned}
$$
이다. $f \in P^\vee$, $y \in M$이면 $\alpha = \tau_{P,M}(f \otimes y)$에서 $\alpha(x_k) = f(x_k)\,y$이므로 역시 (1)의 (ii)에 의해
$$
\begin{aligned}
\sigma(\tau_{P,M}(f \otimes y)) &= \sum_{k=1}^{n} f_k \otimes f(x_k)\,y \\
&= \Bigl(\sum_{k=1}^{n} f(x_k)\,f_k\Bigr) \otimes y \\
&= f \otimes y
\end{aligned}
$$
이다. 순수 텐서가 $P^\vee \otimes_R M$을 생성하므로 $\sigma \circ \tau_{P,M}$은 항등함수이다. 따라서 $\sigma$는 $\tau_{P,M}$의 역함수이다.

(iii) 유한 표시 가군의 (1)에 의해 자연수 $m$, $n$과 완전열 $R^n \xrightarrow{\alpha} R^m \xrightarrow{\beta} P \to 0$이 있다. [[left-exactness-of-hom|준동형 가군의 왼쪽 완전성]]의 (1)을 $R$와 $M$으로의 준동형에 쓰면
$$
\begin{gathered}
0 \to P^\vee \xrightarrow{\beta^\vee} (R^m)^\vee \xrightarrow{\alpha^\vee} (R^n)^\vee, \\
\begin{aligned}
0 &\to \operatorname{ModHom}_R(P, M) \\
&\xrightarrow{\beta^*} \operatorname{ModHom}_R(R^m, M) \\
&\xrightarrow{\alpha^*} \operatorname{ModHom}_R(R^n, M)
\end{aligned}
\end{gathered}
$$
은 완전하다. $M$이 평탄하고 영가군과 $M$의 텐서곱은 영가군이므로, 평탄 가군의 (1)의 (ii)에 의해 앞의 열에 $M$을 텐서곱한
$$
\begin{aligned}
0 &\to P^\vee \otimes_R M \\
&\xrightarrow{\beta^\vee \otimes i_M} (R^m)^\vee \otimes_R M \\
&\xrightarrow{\alpha^\vee \otimes i_M} (R^n)^\vee \otimes_R M
\end{aligned}
$$
도 완전하다. 이 열과 $M$으로의 준동형의 열 앞에 영가군을 하나씩 더 붙이면 항이 다섯인 두 완전열이 되고, $\tau_{P,M}$, $\tau_{R^m,M}$, $\tau_{R^n,M}$과 영가군 사이의 두 사상은 (i)에 의해 가환인 세로 준동형이다. $\tau_{R^m,M}$과 $\tau_{R^n,M}$은 자유 가군의 텐서곱의 (4)에 의해 동형사상이다. [[five-lemma|다섯 보조정리]]의 (3)에 의해 $\tau_{P,M}$은 동형사상이다.

(iv) $P$가 사영 가군이면 (ii)에 의해 $\tau_{P,P}$는 전사이다. 거꾸로 $i_P = \tau_{P,P}(t)$이고 $t = \sum_{k=1}^{n} f_k \otimes x_k$($f_k \in P^\vee$, $x_k \in P$)이면 모든 $x \in P$에서 $x = \sum_{k=1}^{n} f_k(x)\,x_k$이다. 곧 $x_1, \dots, x_n$과 $f_1, \dots, f_n$은 $P$의 쌍대기저 쌍이고, $P$는 사영 가군이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_6$ 위에서 역함수 계산하기]
[[integers-modulo-n|법 n의 정수]]의 환 $R = \mathbb{Z}_6$의 부분가군 $P = \{[0], [3]\}$을 봅시다. $x_1 = [3]$이고 $f_1 : P \to R$가 포함 함수이면 $f_1([3])\,x_1 = [9] = [3]$이므로 $x_1$과 $f_1$은 쌍대기저 쌍입니다. 따라서 $P$는 사영 가군이고 평탄합니다. $R$-준동형 $\alpha : P \to M$은 $\tau_{P,M}(f_1 \otimes \alpha([3]))$입니다. 실제로 이 준동형은 $[3]$을 $[3]\,\alpha([3]) = \alpha([9]) = \alpha([3])$으로 보냅니다.
:::

:::counterexample[평탄하지 않은 유한 표시 가군]
$R = \mathbb{Z}_4$이고 $P = M = R/[2]R$이라 합시다. $P$는 원소가 $2$개이고 $1 \times 1$ 행렬 $([2])$가 $P$의 제시이므로 유한 표시입니다. $P$에서 $R$로 가는 준동형은 $1$의 류를 $[2]a = [0]$인 $a$로 보내므로 영 준동형과, $1$의 류를 $[2]$로 보내는 $f$ 둘뿐입니다. $\tau_{P,P}(f \otimes y)$는 $x$를 $f(x)\,y$로 보내는데, $f(x)$는 $[0]$이나 $[2]$이고 $[2]y = 0$이므로 영 준동형입니다. 따라서 $\tau_{P,P}$는 영 준동형이고 $i_P$는 그 상에 속하지 않습니다. (iv)에 의해 $P$는 사영 가군이 아니고, (1)에 의해 평탄하지도 않습니다. (3)의 (iii)에서 $M$이 평탄하다는 가정을 빼면 결론이 거짓이 될 수 있습니다.
:::

:::counterexample[유한생성이 아닌 평탄 가군]
[[free-module-on-a-set|집합 위의 자유 가군]] $P = \mathbb{Z}^{(\mathbb{N})}$은 평탄하지만 유한생성이 아니므로 사영 가군이 아닙니다. $\tau_{P,P}(t)$는 $t = \sum_{k=1}^{n} f_k \otimes x_k$로 쓰면 값이 모두 $x_1, \dots, x_n$이 생성한 부분가군에 속하는 준동형입니다. 그래서 $i_P$는 $\tau_{P,P}$의 상에 속하지 않습니다. $P$와 $M$이 둘 다 평탄해도 $P$가 유한 표시가 아니면 $\tau_{P,M}$이 전사가 아닐 수 있습니다.
:::

## 확인 질문

:::check[$n \ge 2$일 때 $\mathbb{Z}$-가군 $\mathbb{Z}_n$이 평탄하지 않다는 것을 (1)에서 얻으면?]
$\mathbb{Z}_n$은 $1 \times 1$ 행렬 $(n)$이 제시하므로 유한 표시입니다. 유한생성 사영 가군의 (8)에 의해 $\mathbb{Z}_n$은 사영 가군이 아닙니다. 따라서 (1)에 의해 평탄하지 않습니다.
:::

:::check[(3)의 (iii)과 (iv)만으로 (1)의 "유한 표시이고 평탄하면 사영"을 다시 얻으면?]
$P$가 유한 표시이고 평탄하면 (iii)을 $M = P$에 써서 $\tau_{P,P}$가 동형사상임을 압니다. 특히 $i_P$가 그 상에 속하므로 (iv)에 의해 $P$는 사영 가군입니다. 이때 $i_P = \tau_{P,P}\bigl(\sum_k f_k \otimes x_k\bigr)$로 쓴 $x_k$와 $f_k$가 쌍대기저 쌍입니다.
:::
