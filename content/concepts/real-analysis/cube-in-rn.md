---
title: k-입방체
title_en: k-Cube in ℝⁿ
aliases: [입방체, 특이 입방체, 입방체의 확장, 포함 입방체, 상수 입방체, 0-입방체, singular cube, smooth singular cube, k-cell]
kind: definition
field: real-analysis
msc: ["58A10", "26B20"]
level: undergrad
summary: "ℝᵏ 의 비퇴화 닫힌 상자 T 에서 ℝⁿ 으로 가는 사상 가운데 T 를 품는 열린집합 위의 연속미분가능한 사상으로 늘일 수 있는 것을 k-입방체라 한다. 집합이 아니라 사상이고, 단사이거나 미분이 0 이 아니기를 요구하지 않는다. 미분이 늘이는 방법에 따르지 않는다는 것과 합성의 규칙을 증명한다."
requires: [set, subset, function, function-composition, image-and-preimage, adding-or-removing-an-element, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, square-root-exists, limit-of-a-function, derivative, real-function-space, standard-basis, linear-map, linear-maps-form-a-vector-space, metric-space, metric-space-examples, metric-subspace-topology, open-set-in-metric-space, interior-and-closure, closure-in-a-metric-space, subspace-topology, continuous-map, continuity-in-metric-spaces, composition-of-continuous-maps, subspace-and-continuity, connected-space, continuous-image-of-connected, compact-space, continuous-image-of-compact, convex-set, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, operator-norm-properties, total-derivative, partial-derivative, jacobian-matrix, chain-rule-for-total-derivative, continuously-differentiable-map, second-partial-derivatives, symmetry-of-mixed-partial-derivatives, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, closed-box-in-rn, change-of-variables-with-degenerate-boundary]
proof: full
sources:
  - ref: hulak-stokes-singular-cubes
    loc: "2절 Smooth Singular Cubical Stokes, Remark 2.1; 2.1절 Smooth Singular Cubes, Definition 2.2, Remark 2.3 (p.5)"
    checked: original
    note: "Definition 2.2 는 ℝⁿ⁺¹ 전체에서 C^∞ 인 사상 σ : ℝⁿ⁺¹ → ℝᵐ 을 매끄러운 특이 (n+1)-입방체라 하고 단위 정육면체 위에서 적분한다. Remark 2.1 은 위상수학의 관례에서 매끄러움을 정육면체 위에서만 요구한다는 것과 이 조건이 그보다 강하다는 것을 적는다. 이 항목은 정의역을 비퇴화 닫힌 상자로 하고, 상자를 품는 열린집합 위로 늘일 수 있기만 하면 되며, 미분 횟수를 r 로 밝힌다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장의 Cells 절, tex/diffgeo/stokes.tex:198–219; Motivation: line integrals 절의 각주, tex/diffgeo/stokes.tex:90–92"
    checked: original
    note: "출처는 상자 [a₁, b₁] × … × [a_k, b_k] 에서 V 로 가는 매끄러운 함수를 k-cell 이라 하고, 이 절에는 상자의 끝점에서 매끄럽다는 말의 뜻을 적지 않는다. 앞 절의 각주(90–92행)는 [a, b] 가 열린집합이 아니므로 (a − ε, b + ε) 처럼 써야 한다고 적으며, 상자를 품는 열린집합으로 늘이는 이 항목의 정의와 같은 생각이다. 0-cell 이 점 하나이고 1-cell 이 곡선이라는 것은 출처의 예 (a), (b)이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k$, $n$, $r$은 자연수이다. $\mathbb{R}^k$, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를, $L(\mathbb{R}^k, \mathbb{R}^n)$에는 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)의 거리를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 닫힌 상자와 비퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 것이다. $r$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이고, $r = 1$이면 그 항목의 (1)의 (ii)에 의해 연속미분가능과 같은 말이다. 전미분 $D$는 [[total-derivative|전미분]]의 것이고, 편도함수 $\partial_j$는 [[partial-derivative|편도함수와 방향 미분계수]], 이계 편도함수 $\partial_m \partial_\ell$은 [[second-partial-derivatives|이계 편도함수]]의 것이며, $e_1, \dots, e_k$는 $\mathbb{R}^k$의 [[standard-basis|표준기저]]이다.

**입방체.** $T \subseteq \mathbb{R}^k$이 비퇴화 닫힌 상자라 하자. 사상 $c : T \to \mathbb{R}^n$이 **$r$번 연속미분가능한 $k$-입방체**($r$ times continuously differentiable $k$-cube)인 것은 정확히, $T$를 포함하는 $\mathbb{R}^k$의 열린집합 $O$와 $r$번 연속미분가능한 사상 $\hat{c} : O \to \mathbb{R}^n$이 있어 $T$의 모든 점 $t$에서 $\hat{c}(t) = c(t)$일 때이다. 이런 $\hat{c}$를 $c$의 **확장**이라 한다. $1$번 연속미분가능한 $k$-입방체를 그냥 **$k$-입방체**($k$-cube)라 한다. $T$를 $c$의 정의역, $c(T) = \{c(t) : t \in T\}$를 $c$의 상이라 한다. $S \subseteq \mathbb{R}^n$이고 $c(T) \subseteq S$이면 $c$를 $S$ 안의 $k$-입방체라 한다.

$k$-입방체는 집합이 아니라 사상이다. 두 $k$-입방체는 정의역이 같고 모든 점의 값이 같을 때 정확히 같다. $c$가 단사일 것도, 미분이 $0$이 아닐 것도, $k \le n$일 것도 요구하지 않는다.

**$0$-입방체.** $\mathbb{R}^n$의 **$0$-입방체**($0$-cube)는 $\mathbb{R}^n$의 점 $p$이고, 그 상은 $\{p\}$이다. 모든 $0$-입방체는 모든 $r$에서 $r$번 연속미분가능하다고 한다. 아래의 번호들은 $k \ge 1$인 입방체에 관한 것이다.

다음이 성립한다. 아래에서 $T \subseteq \mathbb{R}^k$은 비퇴화 닫힌 상자이고 $c : T \to \mathbb{R}^n$은 $r$번 연속미분가능한 $k$-입방체이다.

1. (미분은 확장에 따르지 않는다) $\hat{c}$와 $\tilde{c}$가 모두 $c$의 확장이면 $T$의 모든 점 $t$에서 $D\hat{c}(t) = D\tilde{c}(t)$이다. 이 선형사상을 $Dc(t)$로 쓰고, $j \in \{1, \dots, k\}$에 대하여 $\partial_j c(t) = Dc(t)e_j$로 쓴다.
   - (i) 모든 확장 $\hat{c}$에서 $\partial_j c(t) = \partial_j \hat{c}(t)$이고, $Dc : T \to L(\mathbb{R}^k, \mathbb{R}^n)$과 $\partial_j c : T \to \mathbb{R}^n$은 연속이다.
   - (ii) $2 \le r$이면 $i \in \{1, \dots, n\}$, $\ell, m \in \{1, \dots, k\}$, $t \in T$에 대하여 $c$의 확장 $\hat{c}$의 성분 $\hat{c}_i$의 $\partial_m \partial_\ell \hat{c}_i(t)$도 확장에 따르지 않는다. 이것을 $\partial_m \partial_\ell c_i(t)$로 쓰면 $\partial_m \partial_\ell c_i : T \to \mathbb{R}$는 연속이고 $\partial_m \partial_\ell c_i(t) = \partial_\ell \partial_m c_i(t)$이다.
2. (상) $c$는 연속이고, $c(T)$는 공집합이 아닌 $\mathbb{R}^n$의 콤팩트 부분집합이고 연결 부분집합이다.
3. (낮은 횟수) $r' \le r$인 자연수 $r'$에 대하여 $c$는 $r'$번 연속미분가능한 $k$-입방체이다. 특히 $c$는 $k$-입방체이다.
4. (합성)
   - (i) (뒤에 합성) $m$이 자연수이고 $W$가 $c(T)$를 포함하는 $\mathbb{R}^n$의 열린집합이며 $\psi : W \to \mathbb{R}^m$이 $r$번 연속미분가능하면, $t$에서의 값이 $\psi(c(t))$인 사상 $\psi \circ c : T \to \mathbb{R}^m$은 $r$번 연속미분가능한 $k$-입방체이고 $T$의 모든 점 $t$에서 $D(\psi \circ c)(t) = D\psi(c(t)) \circ Dc(t)$이다. 따라서 $\partial_j(\psi \circ c)(t) = D\psi(c(t))\,\partial_j c(t)$이다.
   - (ii) (앞에 합성) $\ell$이 자연수이고 $S \subseteq \mathbb{R}^\ell$이 비퇴화 닫힌 상자이며 $\varphi : S \to \mathbb{R}^k$이 $r$번 연속미분가능한 $\ell$-입방체이고 $\varphi(S) \subseteq T$이면, $s$에서의 값이 $c(\varphi(s))$인 사상 $c \circ \varphi : S \to \mathbb{R}^n$은 $r$번 연속미분가능한 $\ell$-입방체이고 $S$의 모든 점 $s$에서 $D(c \circ \varphi)(s) = Dc(\varphi(s)) \circ D\varphi(s)$이다. 따라서 $j \in \{1, \dots, \ell\}$에서 $\partial_j(c \circ \varphi)(s) = Dc(\varphi(s))\,\partial_j \varphi(s)$이다.
5. (아핀 입방체, 포함 입방체, 상수 입방체) $A \in L(\mathbb{R}^k, \mathbb{R}^n)$이고 $b \in \mathbb{R}^n$이면, $t$에서의 값이 $At + b$인 사상 $T \to \mathbb{R}^n$은 모든 $r$에서 $r$번 연속미분가능한 $k$-입방체이고 그 미분은 $T$의 모든 점에서 $A$이다. 특히 $t$에서의 값이 $t$인 **포함 입방체** $i_T : T \to \mathbb{R}^k$에서는 $\partial_j i_T(t) = e_j$이고, 값이 모두 $b$인 **상수 입방체**에서는 $\partial_j c(t) = 0_{\mathbb{R}^n}$이다.
6. (제한) $T' \subseteq T$가 $\mathbb{R}^k$의 비퇴화 닫힌 상자이면 $c|_{T'}$은 $r$번 연속미분가능한 $k$-입방체이고 $T'$의 모든 점 $t$에서 $D(c|_{T'})(t) = Dc(t)$이다.
:::

:::english
$k$, $n$, $r$ are natural numbers, and all notions are those of the corresponding entries. Let $T \subseteq \mathbb{R}^k$ be a nondegenerate closed box. A map $c : T \to \mathbb{R}^n$ is an **$r$ times continuously differentiable $k$-cube** if and only if there are an open set $O$ of $\mathbb{R}^k$ containing $T$ and an $r$ times continuously differentiable map $\hat{c} : O \to \mathbb{R}^n$ with $\hat{c}(t) = c(t)$ for all $t \in T$. Such a $\hat{c}$ is called an **extension** of $c$. A once continuously differentiable $k$-cube is simply called a **$k$-cube**. We call $T$ the domain of $c$ and $c(T)$ its image; if $c(T) \subseteq S \subseteq \mathbb{R}^n$, then $c$ is a $k$-cube in $S$. A $k$-cube is a map, not a set; two $k$-cubes are equal exactly when they have the same domain and the same values. We do not require $c$ to be injective, its derivative to be nonzero, or $k \le n$. A **$0$-cube** in $\mathbb{R}^n$ is a point $p$ of $\mathbb{R}^n$, with image $\{p\}$; it counts as $r$ times continuously differentiable for every $r$. The numbered statements concern $k \ge 1$, and $c : T \to \mathbb{R}^n$ is an $r$ times continuously differentiable $k$-cube.

1. (The derivative does not depend on the extension) If $\hat{c}$ and $\tilde{c}$ are extensions of $c$, then $D\hat{c}(t) = D\tilde{c}(t)$ for all $t \in T$. We write $Dc(t)$ for this linear map and $\partial_j c(t) = Dc(t)e_j$ for $1 \le j \le k$.
   - (i) For every extension, $\partial_j c(t) = \partial_j \hat{c}(t)$; the maps $Dc : T \to L(\mathbb{R}^k, \mathbb{R}^n)$ and $\partial_j c : T \to \mathbb{R}^n$ are continuous.
   - (ii) If $2 \le r$, then for $1 \le i \le n$, $1 \le \ell, m \le k$ and $t \in T$ the number $\partial_m \partial_\ell \hat{c}_i(t)$ does not depend on the extension $\hat{c}$ either. Writing it $\partial_m \partial_\ell c_i(t)$, the function $\partial_m \partial_\ell c_i : T \to \mathbb{R}$ is continuous and $\partial_m \partial_\ell c_i(t) = \partial_\ell \partial_m c_i(t)$.
2. (Image) $c$ is continuous, and $c(T)$ is a nonempty compact and connected subset of $\mathbb{R}^n$.
3. (Lower orders) For a natural number $r' \le r$, $c$ is an $r'$ times continuously differentiable $k$-cube. In particular $c$ is a $k$-cube.
4. (Composition)
   - (i) If $W$ is an open set of $\mathbb{R}^n$ containing $c(T)$ and $\psi : W \to \mathbb{R}^m$ is $r$ times continuously differentiable, then $\psi \circ c : T \to \mathbb{R}^m$ is an $r$ times continuously differentiable $k$-cube and $D(\psi \circ c)(t) = D\psi(c(t)) \circ Dc(t)$ for all $t \in T$. Hence $\partial_j(\psi \circ c)(t) = D\psi(c(t))\,\partial_j c(t)$.
   - (ii) If $S \subseteq \mathbb{R}^\ell$ is a nondegenerate closed box and $\varphi : S \to \mathbb{R}^k$ is an $r$ times continuously differentiable $\ell$-cube with $\varphi(S) \subseteq T$, then $c \circ \varphi : S \to \mathbb{R}^n$ is an $r$ times continuously differentiable $\ell$-cube and $D(c \circ \varphi)(s) = Dc(\varphi(s)) \circ D\varphi(s)$ for all $s \in S$. Hence $\partial_j(c \circ \varphi)(s) = Dc(\varphi(s))\,\partial_j \varphi(s)$ for $1 \le j \le \ell$.
5. (Affine, inclusion and constant cubes) If $A \in L(\mathbb{R}^k, \mathbb{R}^n)$ and $b \in \mathbb{R}^n$, then the map $T \to \mathbb{R}^n$ with value $At + b$ at $t$ is an $r$ times continuously differentiable $k$-cube for every $r$, with derivative $A$ at every point of $T$. In particular the **inclusion cube** $i_T : T \to \mathbb{R}^k$ with value $t$ at $t$ has $\partial_j i_T(t) = e_j$, and the **constant cube** with value $b$ has $\partial_j c(t) = 0_{\mathbb{R}^n}$.
6. (Restriction) If $T' \subseteq T$ is a nondegenerate closed box of $\mathbb{R}^k$, then $c|_{T'}$ is an $r$ times continuously differentiable $k$-cube and $D(c|_{T'})(t) = Dc(t)$ for all $t \in T'$.
:::

## 직관

네모난 고무판을 공간에 놓는 일을 생각해 봅시다. 고무판의 점 $t$가 공간의 점 $c(t)$에 놓입니다. 고무판을 늘이거나 구부려도 되고, 접거나 두 변을 맞붙여도 되고, 점 하나로 뭉쳐도 됩니다. $k$-입방체는 이렇게 놓인 결과의 모양이 아니라 놓는 방법, 곧 어느 점이 어디로 갔는지까지 적은 사상입니다. 놓인 모양이 같아도 어느 한 점이라도 다른 곳에 놓였으면 서로 다른 입방체입니다.

정의가 상자보다 조금 큰 열린집합 $O$를 쓰는 까닭은 미분 때문입니다. 전미분은 열린집합의 점에서만 정의되므로, 상자의 변이나 꼭짓점에서도 미분을 말하려면 사상이 조금 바깥까지 늘어나 있어야 합니다. 늘이는 방법은 여럿일 수 있지만, 상자 위의 미분은 어떻게 늘여도 같습니다((1)). 상자의 안쪽에서는 두 확장이 같은 함수이므로 미분도 같고, 변 위의 점은 안쪽의 점으로 얼마든지 가까이 갈 수 있으므로 연속인 미분의 값도 거기서 정해지기 때문입니다.

이름은 "입방체"이지만 정의역은 변의 길이가 서로 다른 상자여도 됩니다. $k = 1$이면 정의역은 닫힌구간을 옮긴 것이고, $k = 2$이면 직사각형을 옮긴 것입니다.

## 증명

:::idea
상자 $T$가 자기 내부의 폐포라는 것이 핵심입니다. $\operatorname{Int} T$에서 두 확장은 같은 사상이므로 미분이 같고, $T$ 위의 연속인 두 함수가 $\operatorname{Int} T$에서 같으면 $T$ 전체에서 같습니다. 합성은 확장끼리 합성하면 되는데, 확장의 값이 $W$ 밖으로 나가지 않도록 정의역을 줄입니다.
:::

:::hint
(4)의 (i)에서 $\hat{c}$가 $c$의 확장이면 $\{t \in O : \hat{c}(t) \in W\}$는 $T$를 포함하는 열린집합입니다. (ii)는 (i)에서 $\psi$를 $c$의 확장으로 둔 것입니다.
:::

:::proof
"$k$번 ($n$)"은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], "규칙 ($n$)"은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]], "상자 ($n$)"은 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 번호이다.

**보조 사실.** $(Y, d_Y)$가 거리공간이고 $F, G : T \to Y$가 연속이며 $\operatorname{Int} T$의 모든 점 $z$에서 $F(z) = G(z)$이면 $F = G$이다. $t \in T$이고 $\varepsilon$이 양수라 하자. [[continuity-in-metric-spaces]]의 (1)에 의해, $\lVert z - t \rVert < \delta$인 모든 $z \in T$에서 $d_Y(F(z), F(t)) < \varepsilon$이고 $d_Y(G(z), G(t)) < \varepsilon$인 양수 $\delta$가 있다. [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (i)에 의해 $T = \overline{\operatorname{Int} T}$이므로 [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)에 의해 그런 $z$를 $\operatorname{Int} T$에서 잡을 수 있고, $F(z) = G(z)$이므로 [[metric-space|거리공간]]의 삼각부등식에 의해 $d_Y(F(t), G(t)) < 2\varepsilon$이다. $\varepsilon$은 아무 양수이므로 $d_Y(F(t), G(t)) = 0$이고 $F(t) = G(t)$이다.

**1의 증명.** $\hat{c} : O \to \mathbb{R}^n$과 $\tilde{c} : \tilde{O} \to \mathbb{R}^n$이 $c$의 확장이라 하자. $k$번 (2)의 (iii)에 의해 둘은 연속미분가능하다. $\operatorname{Int} T$는 열린집합이고(상자 (5)) $O$와 $\tilde{O}$에 포함되며, 거기서 $\hat{c}$와 $\tilde{c}$는 모두 $c$와 같다. $\hat{c}|_{\operatorname{Int} T} = \tilde{c}|_{\operatorname{Int} T}$이므로 [[total-derivative|전미분]]의 (4)의 (i)을 두 번 쓰면 $\operatorname{Int} T$의 모든 점에서 $D\hat{c}(z) = D\tilde{c}(z)$이다. $D\hat{c}$와 $D\tilde{c}$는 연속이므로([[continuously-differentiable-map|연속미분가능한 사상]]의 정의) $T$로 제한한 것도 연속이고([[subspace-and-continuity]]의 (2)), 보조 사실에 의해 $T$의 모든 점 $t$에서 $D\hat{c}(t) = D\tilde{c}(t)$이다.

(i) [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $\partial_j \hat{c}(t) = D\hat{c}(t)e_j = \partial_j c(t)$이다. $Dc = (D\hat{c})|_T$는 방금 본 대로 연속이다. [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 (다)에 의해 $\partial_j \hat{c} : O \to \mathbb{R}^n$은 연속이고, 그 제한 $\partial_j c$도 연속이다.

(ii) $2 \le r$이면 $k$번 (2)의 (ii)와 (1)의 (iii)에 의해 $\hat{c}_i$와 $\tilde{c}_i$는 두 번 연속미분가능하다. 그래서 [[second-partial-derivatives|이계 편도함수]]의 정의에 의해 $\partial_m \partial_\ell \hat{c}_i : O \to \mathbb{R}$와 $\partial_m \partial_\ell \tilde{c}_i : \tilde{O} \to \mathbb{R}$가 있고 연속이다. $\operatorname{Int} T$에서 $\hat{c}_i$와 $\tilde{c}_i$가 같으므로 [[partial-derivative|편도함수와 방향 미분계수]]의 (1)의 (iii)에 의해 $\operatorname{Int} T$에서 $\partial_\ell \hat{c}_i$와 $\partial_\ell \tilde{c}_i$가 같고, 이 두 함수에 같은 (iii)을 다시 쓰면 $\operatorname{Int} T$에서 $\partial_m \partial_\ell \hat{c}_i$와 $\partial_m \partial_\ell \tilde{c}_i$가 같다. 둘을 $T$로 제한하면 연속이므로 보조 사실에 의해 $T$에서 같다. 연속은 제한의 연속이고, 순서를 바꾼 등식은 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]에서 나온다.

**2의 증명.** $\hat{c}$가 $c$의 확장이면 $k$번 (2)의 (iii)에 의해 $\hat{c}$는 연속이고, 그 제한 $c$도 연속이다. 상자 (3)에 의해 $T$는 $\mathbb{R}^k$의 콤팩트 부분집합이고 볼록집합이며, 상자 (1)에 의해 공집합이 아니다. [[convex-set|볼록집합]]의 (5)에 의해 $T$는 연결 부분집합이다. 부분공간 $T$는 콤팩트 공간이고 연결공간이므로([[compact-space]]과 [[connected-space]]의 정의), [[continuous-image-of-compact]]의 (1)에 의해 $c(T)$는 콤팩트 부분집합이고 [[continuous-image-of-connected]]의 (1)에 의해 연결 부분집합이다.

**3의 증명.** $k$번 (2)의 (ii)에 의해 $r$번 연속미분가능한 확장은 $r'$번 연속미분가능하다.

**4의 증명.** (i) $\hat{c} : O \to \mathbb{R}^n$이 $c$의 확장이라 하고 $O' = \{t \in O : \hat{c}(t) \in W\}$라 하자. $\hat{c}$는 연속이고 $W$는 열린집합이므로 $O'$은 부분공간 $O$에서 열린집합이고, $O$가 $\mathbb{R}^k$의 열린집합이므로 [[subspace-topology|부분공간 위상]]의 (3)의 (ii)에 의해 $O'$은 $\mathbb{R}^k$의 열린집합이다. $t \in T$이면 $\hat{c}(t) = c(t) \in W$이므로 $T \subseteq O'$이다. $k$번 (3)에 의해 $\hat{c}|_{O'}$은 $r$번 연속미분가능하고 그 값은 모두 $W$에 드므로, 규칙 (5)에 의해 $\psi \circ \hat{c}|_{O'} : O' \to \mathbb{R}^m$은 $r$번 연속미분가능하다. 이것은 $T$에서 $\psi \circ c$와 같으므로 $\psi \circ c$의 확장이다. (1)과 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1), 그리고 [[total-derivative|전미분]]의 (4)의 (i)에 의해 $t \in T$에서
$$
\begin{aligned}
&D(\psi \circ c)(t) = D(\psi \circ \hat{c}|_{O'})(t) \\
&\quad = D\psi(\hat{c}(t)) \circ D\hat{c}(t) \\
&\quad = D\psi(c(t)) \circ Dc(t)
\end{aligned}
$$
이다. 양변을 $e_j$에서 읽으면 마지막 주장이다.

(ii) $\hat{c} : O \to \mathbb{R}^n$이 $c$의 확장이면 $\varphi(S) \subseteq T \subseteq O$이다. (i)을 $\ell$-입방체 $\varphi$, 열린집합 $O$, 사상 $\hat{c}$에 쓰면 $\hat{c} \circ \varphi$는 $r$번 연속미분가능한 $\ell$-입방체이고 $D(\hat{c} \circ \varphi)(s) = D\hat{c}(\varphi(s)) \circ D\varphi(s)$이다. $\varphi(s) \in T$이므로 $\hat{c}(\varphi(s)) = c(\varphi(s))$이고 (1)에 의해 $D\hat{c}(\varphi(s)) = Dc(\varphi(s))$이다.

**5의 증명.** $t \in \mathbb{R}^k$에서의 값이 $At + b$인 사상은 규칙 (1)에 의해 $\mathbb{R}^k$ 위에서 모든 $r$에서 $r$번 연속미분가능하고, [[total-derivative|전미분]]의 (3)에 의해 그 전미분은 모든 점에서 $A$이다. 이 사상이 확장이다. $i_T$는 $A$가 항등사상이고 $b = 0_{\mathbb{R}^k}$인 경우이고, 상수 입방체는 $A$가 영사상인 경우이다.

**6의 증명.** $\hat{c}$가 $c$의 확장이면 $T' \subseteq T \subseteq O$이고 $T'$에서 $\hat{c}$는 $c|_{T'}$과 같으므로 $\hat{c}$는 $c|_{T'}$의 확장이기도 하다. (1)에 의해 $T'$의 모든 점 $t$에서 $D(c|_{T'})(t) = D\hat{c}(t) = Dc(t)$이다.
:::

## 예시와 반례

:::example[원뿔 위로 접힌 정사각형]
$T = \{t \in \mathbb{R}^2 : -1 \le t_1 \le 1,\ -1 \le t_2 \le 1\}$이고 $c(t) = (t_1^2,\ t_1t_2,\ t_2^2)$이면 $c : T \to \mathbb{R}^3$은 2-입방체입니다. 같은 식이 $\mathbb{R}^2$ 전체에서 확장이 되고, 성분이 좌표의 다항식이므로 모든 $r$에서 $r$번 연속미분가능합니다. 편도함수는
$$
\begin{gathered}
\partial_1 c(t) = (2t_1,\ t_2,\ 0), \\
\partial_2 c(t) = (0,\ t_1,\ 2t_2)
\end{gathered}
$$
입니다. $c(-t) = c(t)$이므로 $c$는 단사가 아니고, $t = 0_{\mathbb{R}^2}$에서는 두 편도함수가 모두 $0_{\mathbb{R}^3}$입니다. 그래도 정의를 만족합니다. 상의 점 $x$는 모두 $x_1x_3 = x_2^2$을 만족하므로 상은 원뿔 위에 놓입니다.
:::

:::example[상이 같은 두 1-입방체]
$T = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$이라 합시다. 포함 입방체 $i_T$와, $te_1$에서의 값이 $(1 - t)e_1$인 사상 $c$는 둘 다 $\mathbb{R}^1$의 1-입방체이고 상이 모두 $T$입니다. 그러나 $i_T(0_{\mathbb{R}^1}) = 0_{\mathbb{R}^1}$이고 $c(0_{\mathbb{R}^1}) = e_1$이므로 서로 다른 입방체입니다. (5)에 의해 $\partial_1 i_T = e_1$이고 $\partial_1 c = -e_1$입니다. $i_T$는 $T$를 앞으로, $c$는 거꾸로 지나갑니다.
:::

:::counterexample[끝점에서 기울기가 끝없이 커지는 사상]
같은 $T$에서 $c(te_1) = \sqrt{t}\,e_1$로 정한 $c : T \to \mathbb{R}^1$은 연속이고 상도 $T$이지만 1-입방체가 아닙니다. 확장 $\hat{c} : O \to \mathbb{R}^1$이 있다면 $\hat{c}$의 하나뿐인 성분 $\hat{c}_1$의 편도함수 $L = \partial_1 \hat{c}_1(0_{\mathbb{R}^1})$이 있고, $0$에 가까운 양수 $t$에서 $\sqrt{t}\,t^{-1}$이 $L$에 가까워야 합니다. 그러나 $\sqrt{t}\,t^{-1} = (\sqrt{t})^{-1}$은 $0 < t < (|L| + 1)^{-2}$이면 $|L| + 1$보다 크므로 그럴 수 없습니다. 상 $T$는 포함 입방체 $i_T$의 상이기도 하므로, 입방체인지는 상의 모양이 아니라 사상이 정합니다.
:::

## 확인 질문

:::check[k 가 n 보다 큰 입방체도 있는가?]
있습니다. $T$가 $\mathbb{R}^2$의 비퇴화 닫힌 상자이고 $c(t) = (t_1 + t_2)e_1$이면 $c : T \to \mathbb{R}^1$은 (5)에 의해 2-입방체입니다. $\partial_1 c(t) = \partial_2 c(t) = e_1$입니다. 평면의 판을 직선 위로 납작하게 누른 것입니다.
:::

:::check[확장이 둘이면 상자 밖에서도 미분이 같은가?]
같지 않을 수 있습니다. $T = \{te_1 : 0 \le t \le 1\}$ 위의 값이 $0_{\mathbb{R}^1}$인 상수 입방체에는 $\mathbb{R}^1$ 전체에서 값이 $0_{\mathbb{R}^1}$인 확장이 있고, $te_1$에서의 값이 $t \le 1$이면 $0_{\mathbb{R}^1}$, $t > 1$이면 $(t - 1)^2e_1$인 확장도 있습니다. 뒤의 것의 편도함수는 $t > 1$에서 $2(t - 1)e_1$이고 $t \le 1$에서 $0_{\mathbb{R}^1}$이어서 연속이므로 연속미분가능합니다. 두 확장의 미분은 $T$에서는 같고 $t > 1$에서는 다릅니다. (1)은 $T$의 점에서만 같다고 말합니다.
:::

:::check[퇴화 닫힌 상자를 정의역으로 허락하지 않은 까닭은?]
(1)이 깨지기 때문입니다. $T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ t_2 = 0\}$은 퇴화 닫힌 상자이고, 그 위에서 값이 $0_{\mathbb{R}^1}$인 사상은 $\mathbb{R}^2$ 위의 두 사상 $0_{\mathbb{R}^1}$과 $t_2e_1$로 모두 늘어납니다. $T$의 점에서 $\partial_2$의 값은 앞의 것이 $0_{\mathbb{R}^1}$, 뒤의 것이 $e_1$입니다. $\operatorname{Int} T = \emptyset$이어서 보조 사실의 논법도 쓸 수 없습니다.
:::
