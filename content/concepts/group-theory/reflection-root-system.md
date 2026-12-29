---
title: 반사 근계
title_en: Reflection Root System
aliases: [유한 반사군의 근계, 결정학적 조건이 없는 근계, 비결정학적 근계, 반사 근계의 계수, root system of a finite reflection group, non-crystallographic root system]
kind: definition
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "반사 근계는 유한차원 실내적공간의 영이 아닌 벡터의 유한집합으로서, 원소가 정하는 반사마다 자기 자신으로 옮겨지고 한 직선 위의 원소가 부호만 다른 둘뿐인 것이다. 근계의 정의에서 공간을 생성한다는 조건과 정수 조건을 뺀 것이며, 길이를 모두 1로 고쳐도 반사 근계이다."
requires: [root-system, inner-product-space, norm-in-inner-product-space, orthogonal-vectors, orthogonal-map, subspace, linear-combination-and-span, dimension, dimension-of-subspace, finite-set, image-of-finite-set, subset-of-finite-set, injective-surjective-bijective]
proof: full
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.1절, Proposition 1.7 뒤의 문단 p.3 과 조건 R1–R3 p.4, Remark 1.9 와 Example 1.10 p.4"
    checked: original
    note: "조건 R1, R2, R3 이 이 항목의 (i), (ii), (iii)이다. 출처는 이것을 Root system 이라 부르고, 이 항목은 정수 조건이 있는 근계와 구별하려고 이름을 달리했다. 출처의 조건에는 영벡터를 뺀다는 말이 따로 없고, 이 항목은 (i)에 적었다. 원소가 단위벡터일 것을 더 요구하기도 한다고 출처는 덧붙인다. Example 1.10 은 정사각형의 꼭짓점과 변의 중점으로 된, 길이가 두 가지인 예이다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.2절 Root Systems, 첫 두 문단과 식 (2.1), (2.2) p.16, Figure 2.2 p.17, 2.2.1절 Definition 2.2.4 p.18, 2.2.1절의 마지막 문단 p.19"
    checked: original
    note: "출처는 공간을 생성하는 유한집합에 식 (2.1), (2.2)를 요구한다. 이 항목은 생성을 요구하지 않는다. 출처의 근계에 식 (2.3)의 정수 조건을 더한 것이 Definition 2.2.4 의 crystallographic root system 이고, 이것이 이 사이트의 근계이다. 예시 '정십각형의 꼭짓점'은 Figure 2.2 의 Φ(I_2(5))이고, 그것이 정수 조건을 만족하게 할 수 없다는 것도 p.19 에 적혀 있다."
  - ref: geck-malle-reflection-groups
    loc: "2.11. Root systems, p.15–16"
    checked: original
    note: "출처는 영벡터가 없는 유한집합에 (R1), (R2)를 요구한다. (R1)이 (ii)이고, (R2)는 두 근 α, β 마다 w_α(β)가 근이라는 꼴이다. 이 항목의 (1)이 (iii)과 이 꼴이 같다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
내적과 내적공간은 [[inner-product-space|내적과 내적공간]], 노름 $\lVert x \rVert$와 단위벡터는 [[norm-in-inner-product-space|내적공간의 노름]], 직교사상은 [[orthogonal-map|직교사상]]의 것이다. $E$, $E'$은 유한차원 실내적공간이다. $\alpha \in E$, $\alpha \ne 0_E$에 대한 $n(v, \alpha)$와 반사 $s_\alpha$, 유한집합 $X$가 생성하는 부분공간 $\operatorname{span} X$, 집합 $\mathbb{R}\alpha$와 $-X$는 [[root-system|근계]]의 것이다.

**반사 근계.** $E$의 부분집합 $\Phi$가 $E$ 안의 **반사 근계**(root system of a finite reflection group)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (i) $\Phi$는 유한집합이고 $0_E \notin \Phi$이다.
- (ii) 모든 $\alpha \in \Phi$에서 $\mathbb{R}\alpha \cap \Phi = \{\alpha, -\alpha\}$이다.
- (iii) 모든 $\alpha \in \Phi$에서 $s_\alpha(\Phi) = \Phi$이다.

$\Phi$가 $E$를 생성할 것도, $n(\beta, \alpha)$가 정수일 것도 요구하지 않는다. $\Phi$의 원소를 **근**이라 하고, $\dim \operatorname{span} \Phi$를 $\Phi$의 **계수**(rank)라 한다.

$x \in E$, $x \ne 0_E$이면 $\hat{x} = \lVert x \rVert^{-1} x$로 쓴다. 이것은 단위벡터이다. $E$의 부분집합 $X$가 $0_E$를 원소로 갖지 않으면 $\hat{X} = \{\hat{x} : x \in X\}$로 쓴다.

다음이 성립한다. $\Phi$는 $E$ 안의 반사 근계이다.

1. (조건의 다른 꼴) $E$의 부분집합 $X$가 (i)과 (ii)를 만족하면, $X$가 반사 근계인 것은 정확히 모든 $\alpha, \beta \in X$에서 $s_\alpha(\beta) \in X$일 때이다.
2. (근계와의 관계) $E$ 안의 근계는 $E$ 안의 반사 근계이고, 두 뜻의 계수는 같다. 거꾸로 반사 근계 $\Phi$가 내적공간 $\operatorname{span} \Phi$ 안의 근계인 것은 정확히 모든 $\alpha, \beta \in \Phi$에서 $n(\beta, \alpha)$가 정수일 때이다.
3. (길이를 $1$로 고치기) $\hat{\Phi}$도 $E$ 안의 반사 근계이고 $\operatorname{span} \hat{\Phi} = \operatorname{span} \Phi$이다. $\alpha$를 $\hat{\alpha}$로 보내는 함수 $\Phi \to \hat{\Phi}$는 [[injective-surjective-bijective|전단사]]이고, 모든 $\alpha, \beta \in \Phi$에서 $s_{\hat{\alpha}} = s_\alpha$이고 $s_\alpha(\hat{\beta})$는 $s_\alpha(\beta)$를 길이 $1$로 고친 것이다.
4. (부분공간, 합집합, 직교사상)
   - (i) $D$가 $E$의 [[subspace|부분공간]]이면 $\Phi \cap D$는 $E$ 안의 반사 근계이다. 또 $X \subseteq D$이면, $X$가 $E$ 안의 반사 근계인 것은 정확히 내적공간 $D$ 안의 반사 근계일 때이다.
   - (ii) $\Phi_1, \Phi_2 \subseteq E$이고 모든 $\alpha \in \Phi_1$, $\beta \in \Phi_2$에서 $\alpha \perp \beta$라 하자. $\Phi_1 \cup \Phi_2$가 반사 근계인 것은 정확히 $\Phi_1$과 $\Phi_2$가 둘 다 반사 근계일 때이다.
   - (iii) $T : E \to E'$이 직교사상이면 $T(\Phi)$는 $E'$ 안의 반사 근계이고, 모든 $\alpha \in \Phi$와 $v \in E$에서 $T(s_\alpha(v)) = s_{T\alpha}(Tv)$이다.
5. (계수가 작을 때) 계수가 $0$인 반사 근계는 $\emptyset$뿐이고, $\emptyset$은 모든 $E$ 안의 반사 근계이다. 계수가 $1$인 $E$ 안의 반사 근계는 정확히 $\alpha \in E$, $\alpha \ne 0_E$에 대한 집합 $\{\alpha, -\alpha\}$이다.
:::

:::english
Let $E$ be a finite-dimensional real inner product space, with $n(v,\alpha)$ and $s_\alpha$ as in the entry on root systems. A subset $\Phi \subseteq E$ is a **reflection root system** (the root system of a finite reflection group) if (i) $\Phi$ is finite and $0 \notin \Phi$; (ii) $\mathbb{R}\alpha \cap \Phi = \{\alpha, -\alpha\}$ for all $\alpha \in \Phi$; (iii) $s_\alpha(\Phi) = \Phi$ for all $\alpha \in \Phi$. It need not span $E$, and the numbers $n(\beta,\alpha)$ need not be integers. Its **rank** is $\dim\operatorname{span}\Phi$. For $x \neq 0$ put $\hat{x} = x/\lVert x\rVert$.

1. If $X$ satisfies (i) and (ii), then (iii) is equivalent to: $s_\alpha(\beta) \in X$ for all $\alpha, \beta \in X$.
2. Every root system in $E$ is a reflection root system of the same rank. A reflection root system $\Phi$ is a root system in $\operatorname{span}\Phi$ iff $n(\beta,\alpha) \in \mathbb{Z}$ for all $\alpha,\beta\in\Phi$.
3. $\hat{\Phi} = \{\hat{\alpha} : \alpha\in\Phi\}$ is a reflection root system with the same span, $\alpha \to \hat{\alpha}$ is a bijection, $s_{\hat{\alpha}} = s_\alpha$, and $s_\alpha(\hat{\beta})$ is the normalization of $s_\alpha(\beta)$.
4. (i) $\Phi\cap D$ is a reflection root system for every subspace $D$; for $X\subseteq D$ it does not matter whether the conditions are read in $D$ or in $E$. (ii) If $\Phi_1 \perp \Phi_2$, then $\Phi_1\cup\Phi_2$ is a reflection root system iff both $\Phi_1$ and $\Phi_2$ are. (iii) If $T : E\to E'$ is linear and orthogonal, then $T(\Phi)$ is a reflection root system and $T(s_\alpha(v)) = s_{T\alpha}(Tv)$.
5. The only reflection root system of rank $0$ is $\emptyset$; those of rank $1$ are the sets $\{\alpha,-\alpha\}$ with $\alpha\neq 0$.
:::

## 직관

거울 여러 장이 한 점에서 만나고, 어느 거울에 비추어도 거울들의 배치가 그대로라고 합시다. 거울마다 수직인 화살표를 양쪽으로 하나씩 세우면 화살표의 모임이 생기고, 이 모임도 모든 거울에 대해 제자리로 돌아옵니다. 이것이 반사 근계입니다. 거울은 근이 정하지만, 거꾸로 거울을 알아도 화살표의 길이는 정해지지 않습니다. (3)은 길이가 아무래도 좋다면 모두 $1$로 맞춰도 된다고 말합니다.

근계와 견주면 두 조건이 빠졌습니다. 첫째, 정수 조건이 없습니다. 그래서 정십각형의 꼭짓점 열 개처럼 근계에서 탈락한 배치가 들어옵니다. 둘째, 공간을 생성하지 않아도 됩니다. 3차원 공간에 거울이 한 장만 서 있어도 괜찮습니다. 거울이 닿지 않는 방향이 남아 있을 뿐입니다.

길이를 마음대로 바꿀 수 있는 것은 아닙니다. 거울에 비추면 길이가 그대로이므로, 거울로 서로 옮겨지는 두 근의 길이는 같아야 합니다. 모두 $1$로 맞추는 것은 이 조건을 저절로 지킵니다.

## 증명

:::idea
반사는 단사이고 $\Phi$는 유한하므로, 반사가 $\Phi$를 $\Phi$ 안으로 보내면 저절로 $\Phi$를 가득 채웁니다. 나머지는 반사와 직교사상이 길이를 지킨다는 것에서 나옵니다.
:::

:::hint
(4)의 (ii)에서 합집합이 반사 근계일 때, $\alpha, \beta \in \Phi_1$이면 $s_\alpha(\beta)$는 $\operatorname{span} \Phi_1$에 있습니다. 이것이 $\Phi_2$의 원소라면 자기 자신과의 내적은 얼마일까요?
:::

:::proof
반사 $s_\alpha$가 선형이고 직교사상이라는 것, $s_\alpha(\alpha) = -\alpha$, $s_{c\alpha} = s_\alpha$($c \ne 0$)는 [[root-system|근계]]의 (1)의 (i)과 (iii)이다. 직교사상은 단사이고 노름을 지킨다([[orthogonal-map|직교사상]]의 (1), (2)).

**(1)** (iii)이 성립하면 $s_\alpha(\beta) \in s_\alpha(X) = X$이다. 거꾸로 모든 $\alpha, \beta \in X$에서 $s_\alpha(\beta) \in X$이면 $s_\alpha(X) \subseteq X$이다. $s_\alpha$는 단사이므로 $|s_\alpha(X)| = |X|$이고([[image-of-finite-set|유한집합의 상]]의 (2)), [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $s_\alpha(X) = X$이다.

**(2)** 근계는 정의에 의해 (i)을 만족하고, 근계의 (2)에 의해 (ii)와 (iii)을 만족한다. 근계의 계수는 $\dim E$이고 $\operatorname{span} \Phi = E$이므로 두 계수는 같다. 이제 $\Phi$가 반사 근계라 하고 $D = \operatorname{span} \Phi$로 두자. $D$의 내적은 $E$의 내적을 제한한 것이므로 $n(\beta, \alpha)$와 $s_\alpha(\beta)$($\alpha, \beta \in \Phi$)는 $D$에서 셈해도 같다. $\Phi$는 $D$를 생성하는 유한집합이고 $0$을 원소로 갖지 않는다. $c\alpha \in \Phi$이면 $c\alpha \in \{\alpha, -\alpha\}$이고 $\alpha \ne 0_E$이므로 $c = 1$이거나 $c = -1$이다. 또 $s_\alpha(\beta) \in \Phi$이다. 곧 $D$ 안의 근계의 네 조건 가운데 정수 조건을 뺀 셋은 언제나 성립한다. 따라서 $\Phi$가 $D$ 안의 근계인 것은 정확히 정수 조건이 성립할 때이다.

**(3)** 노름의 동차성에서 $\hat{x}$는 단위벡터이다. $\hat{\alpha} = \hat{\beta}$이면 $\beta = \lVert \beta \rVert \lVert \alpha \rVert^{-1} \alpha$는 $\mathbb{R}\alpha \cap \Phi$의 원소이고 $\alpha$의 양수배이므로 $\beta = \alpha$이다. 그래서 함수 $\Phi \to \hat{\Phi}$는 전단사이고 $\hat{\Phi}$는 유한집합이다. $\hat{\alpha}$는 $\alpha$의 $0$이 아닌 배수이므로 $s_{\hat{\alpha}} = s_\alpha$이고, $\Phi$를 포함하는 부분공간과 $\hat{\Phi}$를 포함하는 부분공간은 같다. $s_\alpha$는 선형이고 노름을 지키므로
$$
\begin{aligned}
s_\alpha(\hat{\beta}) &= \lVert \beta \rVert^{-1} s_\alpha(\beta) \\
&= \lVert s_\alpha(\beta) \rVert^{-1} s_\alpha(\beta)
\end{aligned}
$$
이다. 이것은 $s_\alpha(\beta) \in \Phi$를 길이 $1$로 고친 것이므로 $\hat{\Phi}$의 원소이다. 끝으로 $\mathbb{R}\hat{\alpha}$의 단위벡터는 $\hat{\alpha}$와 $-\hat{\alpha}$뿐이고, $-\hat{\alpha}$는 $-\alpha \in \Phi$를 고친 것이므로 $\mathbb{R}\hat{\alpha} \cap \hat{\Phi} = \{\hat{\alpha}, -\hat{\alpha}\}$이다. (1)에 의해 $\hat{\Phi}$는 반사 근계이다.

**(4)** (i) $\Phi \cap D$는 유한집합이고 $0_E$를 원소로 갖지 않는다. $\alpha \in \Phi \cap D$이면 $\alpha, -\alpha \in D$이므로 $\mathbb{R}\alpha \cap (\Phi \cap D) = \{\alpha, -\alpha\}$이다. $\alpha, \beta \in \Phi \cap D$이면 $s_\alpha(\beta) = \beta - n(\beta, \alpha)\alpha$는 $\Phi$에도 $D$에도 속한다. (1)에 의해 $\Phi \cap D$는 반사 근계이다. $X \subseteq D$일 때 세 조건에 나오는 것은 $X$의 원소의 배수와 $X$의 원소끼리의 $s_\alpha(\beta)$뿐이고, 이들은 $D$에서 셈하나 $E$에서 셈하나 같다.

(ii) $\alpha \in \Phi_1$, $\beta \in \Phi_2$이면 $n(\beta, \alpha) = 0$이므로 $s_\alpha(\beta) = \beta$이고, 마찬가지로 $s_\beta(\alpha) = \alpha$이다. 두 집합이 둘 다 반사 근계라 하자. 합집합은 유한집합이고 $0_E$를 원소로 갖지 않는다. $\alpha \in \Phi_1$이고 $c\alpha \in \Phi_2$이면 $c\langle \alpha, \alpha \rangle = 0$에서 $c = 0$이 되어 $0_E \in \Phi_2$이므로 모순이다. 따라서 $\mathbb{R}\alpha \cap (\Phi_1 \cup \Phi_2) = \{\alpha, -\alpha\}$이다. $\Phi_2$의 원소에서도 같다. $s_\alpha(\beta)$는 두 근이 같은 집합에 있으면 그 집합에 있고, 다른 집합에 있으면 $\beta$이다. (1)에 의해 합집합은 반사 근계이다.

거꾸로 $\Phi_1 \cup \Phi_2$가 반사 근계라 하자. $\Phi_1$은 유한집합이고 $0_E$를 원소로 갖지 않는다. $\alpha, \beta \in \Phi_1$이면 $-\alpha$와 $s_\alpha(\beta)$는 $\Phi_1 \cup \Phi_2$에 속하고 $\operatorname{span} \Phi_1$에도 속한다. $\Phi_2$의 원소 $\gamma$는 $\Phi_1$의 모든 원소와 직교하므로 $\operatorname{span} \Phi_1$의 모든 원소와 직교하고, 그래서 $\gamma \in \operatorname{span} \Phi_1$이면 $\langle \gamma, \gamma \rangle = 0$이 되어 $\gamma = 0_E$이므로 모순이다. 따라서 $-\alpha, s_\alpha(\beta) \in \Phi_1$이다. $\mathbb{R}\alpha \cap \Phi_1$은 $\{\alpha, -\alpha\}$에 포함되고 두 원소를 모두 가지므로 이것과 같다. (1)에 의해 $\Phi_1$은 반사 근계이다. $\Phi_2$도 같다.

(iii) 둘째 주장은 근계의 (1)의 (iv)이다. $T$는 단사인 선형사상이므로 $T(\Phi)$는 유한집합이고 $0_{E'}$을 원소로 갖지 않으며, $cT\alpha = T(c\alpha) \in T(\Phi)$인 것은 정확히 $c\alpha \in \Phi$일 때이다. 따라서 $\mathbb{R}T\alpha \cap T(\Phi) = \{T\alpha, -T\alpha\}$이다. $s_{T\alpha}(T\beta) = T(s_\alpha(\beta)) \in T(\Phi)$이므로 (1)에 의해 $T(\Phi)$는 반사 근계이다.

**(5)** 근은 $0_E$가 아니므로 $\Phi \ne \emptyset$이면 $\operatorname{span} \Phi \ne \{0_E\}$이고 계수는 $1$ 이상이다. $\emptyset$은 세 조건을 만족하고 $\operatorname{span} \emptyset = \{0_E\}$이다. 계수가 $1$이면 $\alpha \in \Phi$를 하나 잡을 때 $\mathbb{R}\alpha \subseteq \operatorname{span} \Phi$이고 두 부분공간의 차원이 같으므로 $\operatorname{span} \Phi = \mathbb{R}\alpha$이다([[dimension-of-subspace|부분공간의 차원]]의 (5)). 따라서 $\Phi = \mathbb{R}\alpha \cap \Phi = \{\alpha, -\alpha\}$이다. 거꾸로 $\alpha \ne 0_E$이면 $s_\alpha$는 $\alpha$와 $-\alpha$를 맞바꾸므로 $\{\alpha, -\alpha\}$는 반사 근계이고 계수는 $1$이다.
:::

## 예시와 반례

:::example[정십각형의 꼭짓점]
$\mathbb{R}^2$에서 정십각형의 열 꼭짓점
$$
\begin{aligned}
&\bigl(\cos(k\pi/5),\ \sin(k\pi/5)\bigr), \\
&\qquad k = 0, 1, \dots, 9
\end{aligned}
$$
를 $\Phi$라 합시다. 꼭짓점 $\alpha$에서 $s_\alpha$는 $\alpha$와 수직인 직선에 대한 대칭이고, 정십각형은 이 직선에 대해 대칭입니다. 마주 보는 꼭짓점은 부호만 다르므로 $\Phi$는 반사 근계입니다. 그러나 이웃한 두 꼭짓점 $\alpha$, $\beta$에서 $n(\beta, \alpha) = 2\cos(\pi/5)$는 $1$보다 크고 $2$보다 작습니다. 정수가 아니므로 $\Phi$는 근계가 아닙니다.
:::

:::example[평면에 거울 한 장]
$\mathbb{R}^2$에서 $\{e_1, -e_1\}$은 계수가 $1$인 반사 근계입니다. $\mathbb{R}^2$를 생성하지 않으므로 $\mathbb{R}^2$ 안의 근계는 아니지만, 직선 $\mathbb{R}e_1$ 안의 근계입니다.
:::

:::counterexample[정오각형의 꼭짓점]
$\mathbb{R}^2$에서 정오각형의 꼭짓점 다섯 개는 반사 근계가 아닙니다. 마주 보는 꼭짓점이 없어서 $\alpha$와 함께 $-\alpha$가 들어 있지 않습니다. 부호를 바꾼 다섯 개를 더하면 위의 정십각형이 됩니다.
:::

:::counterexample[길이를 하나만 바꾼 정육각형]
원점을 중심으로 하는 정육각형의 꼭짓점 여섯 개는 반사 근계입니다. 여기서 마주 보는 한 쌍 $\pm\beta$만 $\pm 2\beta$로 바꿉시다. 이웃한 꼭짓점 $\alpha$에서 $s_\alpha$는 $2\beta$를 길이가 $2$인 다른 방향의 벡터로 보내는데, 그런 원소는 없습니다. 그래서 반사 근계가 아닙니다.
:::

## 확인 질문

:::check[좌표축 위의 네 벡터 e₁, −e₁, 3e₂, −3e₂ 는 반사 근계일까요? 근계일까요?]
둘 다 맞습니다. $\{e_1, -e_1\}$과 $\{3e_2, -3e_2\}$는 계수가 $1$인 반사 근계이고 서로 직교하므로 (4)의 (ii)에 의해 합집합도 반사 근계입니다. $n(3e_2, e_1) = n(e_1, 3e_2) = 0$이고 나머지는 $2$나 $-2$이므로 (2)에 의해 근계이기도 합니다. 직교하는 두 근의 길이는 서로 아무 관계가 없습니다.
:::

:::check[반사 근계의 원소의 개수는 언제나 짝수일까요?]
그렇습니다. $\alpha$와 $-\alpha$는 서로 다르고 함께 들어 있으므로 $\Phi$는 두 개씩 짝지어집니다. $\Phi = \emptyset$이면 $0$개입니다.
:::
