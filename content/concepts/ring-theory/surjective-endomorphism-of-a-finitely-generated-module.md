---
title: 유한생성 가군의 전사 자기준동형
title_en: Surjective Endomorphisms of Finitely Generated Modules
aliases: [전사 자기준동형은 동형사상, 가환환 위의 자유 가군의 계수, invariant basis number for commutative rings, surjective endomorphism of a finite module]
kind: theorem
field: ring-theory
msc: ["13C10", "13C05"]
level: undergrad
summary: "가환환 위의 유한생성 가군의 전사 자기준동형은 동형사상이다. 따라서 Rⁿ 을 생성하는 n 개의 원소는 기저이고, Rᵐ 과 Rⁿ 이 동형이면 m 과 n 이 같다."
requires: [set, function, function-composition, injective-surjective-bijective, proof-by-contradiction, ring, ideal, polynomial-ring, module, matrix-over-a-ring, generated-submodule, module-homomorphism, kernel-and-image-of-module-homomorphism, direct-sum-of-modules, independence-and-basis-of-modules, rank-of-free-module-over-a-domain, modules-vector-spaces-and-abelian-groups, monic-relation-of-an-endomorphism, nakayama-lemma]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Cayley-Hamilton 절, lemma-fun(태그 05G8), algebra.tex:2899–2919; Miscellany 절, lemma-map-cannot-be-injective(태그 05WI), algebra.tex:2753–2762; lemma-rank(태그 0FJ7), algebra.tex:2795–2807"
    checked: original
    note: "(1)은 lemma-fun 이다. 출처의 첫 증명은 M 을 x 가 φ 로 작용하는 R[x]-가군으로 보고 아이디얼 (x) 와 항등함수에 lemma-charpoly-module-ideal 을 쓴다. 이 항목의 증명은 같은 R[X]-가군에 나카야마 보조정리의 (1)을 쓰므로 같은 논법이다. (3)의 둘째 문장은 lemma-rank 이다. 출처는 이것을 n > m 이면 R^n → R^m 이 단사일 수 없다는 lemma-map-cannot-be-injective 에서 얻고, 이 항목은 (1)에서 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이라 하자. 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것, 기저는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 것이고, $R^n$($n \ge 0$)은 [[direct-sum-of-modules|가군의 유한 직합]]의 (3)의 $R$-가군이다($R^0$은 영가군이다).

1. $M$이 유한생성 $R$-[[module|가군]]이고 $\varphi : M \to M$이 전사인 $R$-[[module-homomorphism|준동형]]이면, $\varphi$는 단사이고 따라서 동형사상이다.
2. $n$이 $0$ 이상인 정수이고 $y_1, \dots, y_n$이 $R^n$을 생성하는 길이 $n$인 열이면, 이 열은 $R^n$의 기저이다.
3. $m$, $n$이 $0$ 이상인 정수라 하자. 전사인 $R$-준동형 $R^m \to R^n$이 있으면 $m \ge n$이다. 따라서 $R^m \cong R^n$이면 $m = n$이고, 한 $R$-가군의 두 기저는 길이가 같다.
:::

:::english
Let $R$ be a commutative ring with identity; $R^n$ ($n \ge 0$) is the $R$-module of the entry on finite direct sums ($R^0$ is the zero module).

1. If $M$ is a finitely generated $R$-module and $\varphi : M \to M$ is a surjective $R$-homomorphism, then $\varphi$ is injective and hence an isomorphism.
2. If $n \ge 0$ is an integer and $y_1, \dots, y_n$ is a sequence of length $n$ generating $R^n$, then this sequence is a basis of $R^n$.
3. Let $m, n \ge 0$ be integers. If there is a surjective $R$-homomorphism $R^m \to R^n$, then $m \ge n$. Hence $R^m \cong R^n$ implies $m = n$, and any two bases of an $R$-module have the same length.
:::

## 직관

원소가 유한 개인 집합에서 자기 자신으로 가는 전사는 단사입니다. 유한차원 벡터공간에서 자기 자신으로 가는 선형사상도 그렇습니다. (1)은 유한생성 가군에서도 준동형이면 같은 일이 일어난다고 말합니다. 유한생성 가군은 원소가 무한히 많을 수 있고 차원이라는 수도 없으므로, 세어서 증명할 수는 없습니다.

증명은 $\varphi$를 부정원 $X$를 곱하는 일로 봅니다. $\varphi$가 전사라는 것은 "$M$의 모든 원소가 $X$의 배수이다", 곧 $X$가 생성한 아이디얼 $I$에 대해 $IM = M$이라는 말이 됩니다. [[nakayama-lemma|나카야마 보조정리]]는 $1 - Xg$ 꼴의 원소가 $M$을 소멸시킨다고 하고, 이것은 $g$를 곱하는 일이 $X$를 곱하는 일을 되돌린다는 뜻입니다. $\varphi$의 역함수가 $\varphi$의 다항식으로 나타나는 셈입니다.

(3)은 정역 위에서는 가군 강의의 [[rank-of-free-module-over-a-domain|자유 가군의 계수]]에서 분수체로 옮겨 증명한 사실입니다. 여기서는 $R$이 정역이 아니어도 성립하는 증명을 얻습니다.

단사인 자기준동형은 전사가 아닐 수 있습니다. 전사와 단사의 자리를 바꾼 말은 거짓입니다(반례 '2를 곱하는 사상').

## 증명

:::idea
$M$을 $X$가 $\varphi$로 작용하는 $R[X]$-가군으로 보고, $X$가 생성한 아이디얼에 나카야마 보조정리의 (1)을 쓴다. (3)은 $R^n$에서 $R^m$으로 내려갔다가 돌아오는 전사를 만들어 (1)에 어긋나게 한다.
:::

:::hint
$(1 - Xg) \cdot x = 0$이고 $X \cdot x = 0$이면 $x$는 무엇인가?
:::

:::hint
$m < n$일 때 처음 $m$개의 성분만 남기는 전사 $R^n \to R^m$의 핵에는 어떤 원소가 있는가?
:::

:::proof
**1.** [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (3)에 의해 $M$은 $X \cdot x = \varphi(x)$인 $R[X]$-가군이고, $R[X]$-가군으로 유한생성이다. $I = XR[X]$로 두자. $\varphi$가 전사이므로 $y \in M$마다 $y = \varphi(x) = X \cdot x$인 $x \in M$이 있고 $y \in IM$이다. 곧 $IM = M$이다. [[nakayama-lemma|나카야마 보조정리]]의 (1)을 환 $R[X]$에 쓰면 $g \in R[X]$가 있어 모든 $x \in M$에서 $(1 - Xg) \cdot x = 0_M$이다. $\varphi(x) = 0_M$이면
$$
\begin{aligned}
x &= (Xg) \cdot x = g \cdot (X \cdot x) \\
&= g \cdot 0_M = 0_M
\end{aligned}
$$
이다. 따라서 $\operatorname{Ker} \varphi = \{0_M\}$이고 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 (3)에 의해 $\varphi$는 단사이다.

**2.** 열 $y_1, \dots, y_n$의 일차결합 사상 $\lambda : R^n \to R^n$은 가군의 일차독립과 기저의 (1)에 의해 $R$-준동형이고, 열이 $R^n$을 생성하므로 전사이다. $R^n$은 유한생성이므로 (1)에 의해 $\lambda$는 동형사상이고, [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (1)에 의해 열은 $R^n$의 기저이다.

**3.** $f : R^m \to R^n$이 전사인 $R$-준동형이고 $m < n$이라 하자. $r \in R^n$을 처음 $m$개의 성분만 남긴 $(r_1, \dots, r_m)$으로 보내는 함수 $g : R^n \to R^m$은 덧셈과 스칼라배가 성분마다 정해지므로 $R$-준동형이고 전사이다($m = 0$이면 영 준동형이다). $f \circ g : R^n \to R^n$은 전사인 $R$-준동형이므로 (1)에 의해 단사이다. 그런데 $n \ge 1$이고 $m < n$이므로 $n$번째 성분이 $1$이고 나머지 성분이 $0$인 $e_n$에서 $g(e_n) = 0$이고 $f(g(e_n)) = 0$이다. $R$에서 $1 \ne 0$이므로 $e_n \ne 0$이고, 이것은 모순이다. 따라서 $m \ge n$이다.

$R^m \cong R^n$이면 양쪽 방향으로 전사 준동형이 있으므로 $m \ge n$이고 $n \ge m$이다. $R$-가군 $M$이 길이 $m$인 기저와 길이 $n$인 기저를 가지면 가군의 일차독립과 기저의 (1)에 의해 $R^m \cong M \cong R^n$이므로 $m = n$이다.
:::

## 예시와 반례

:::example[정역이 아닌 환 위의 두 생성원]
$R = \mathbb{Z}_6$, $y_1 = ([1], [2])$, $y_2 = ([2], [5])$라 합시다. $y_2 - [2]y_1 = ([0], [1])$이고 $y_1 - [2]([0], [1]) = ([1], [0])$이므로 두 원소는 $R^2$를 생성합니다. (2)에 의해 이 열은 기저입니다. 직접 확인하면, $r_1y_1 + r_2y_2 = 0$일 때 첫째 성분에서 $r_1 = -[2]r_2$이고 둘째 성분에서 $[2]r_1 + [5]r_2 = -[4]r_2 + [5]r_2 = r_2 = [0]$이므로 $r_1 = r_2 = [0]$입니다.
:::

:::counterexample[2를 곱하는 사상]
$\mathbb{Z}$-가군 $\mathbb{Z}$에서 $\varphi(x) = 2x$는 단사이지만 $1$을 값으로 갖지 않으므로 전사가 아닙니다. (1)에서 "전사이면 단사"를 "단사이면 전사"로 바꿀 수 없습니다.
:::

:::counterexample[유한생성이 아닌 가군의 전사 자기준동형]
$\mathbb{Z}$-가군 $M = \mathbb{Z}[X]$에서 $\operatorname{coef}_n(\varphi(f)) = \operatorname{coef}_{n+1}(f)$로 정한 $\varphi$는 상수항을 버리고 계수를 한 자리씩 내리는 준동형입니다. $\varphi(Xf) = f$이므로 전사이지만 $\varphi(1) = 0$이므로 단사가 아닙니다. $M$이 유한생성이 아니어서 (1)을 쓸 수 없습니다.
:::

## 확인 질문

:::check[(1)의 역함수는 어떻게 쓸 수 있는가?]
증명의 $g$로 쓸 수 있습니다. 모든 $x$에서 $x = X \cdot (g \cdot x) = g \cdot (X \cdot x)$이므로 $\varphi^{-1}(x) = g \cdot x$입니다. $g = \sum_{e=0}^{N} b_eX^e$이면 $\varphi^{-1} = b_0\varphi^0 + b_1\varphi + \cdots + b_N\varphi^N$입니다.
:::

:::check[(2)에서 생성을 일차독립으로 바꾸면 어떻게 되는가?]
거짓입니다. $\mathbb{Z}^1$에서 길이 $1$인 열 $(2)$는 일차독립이지만 $\mathbb{Z}^1$을 생성하지 않으므로 기저가 아닙니다. 체 위에서는 길이가 차원과 같은 일차독립인 열이 기저가 되지만, 일반 가환환 위에서는 그렇지 않습니다.
:::
