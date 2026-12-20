---
title: 열린집합 사이의 미분동형
title_en: Diffeomorphisms between Open Sets
aliases: [미분동형, k번 연속미분가능한 미분동형, diffeomorphism, C^k diffeomorphism]
kind: definition
field: real-analysis
msc: ["26B10"]
level: undergrad
summary: "ℝⁿ 의 두 열린집합 V, U 사이의 전단사 φ : V → U 가 그 역과 함께 k번 연속미분가능하면 V 에서 U 로의 k번 연속미분가능한 미분동형이라 한다. 미분동형의 전미분은 모든 점에서 가역이고 역의 전미분이 그 역이라는 것, 단사이고 전미분이 늘 가역인 k번 연속미분가능한 사상은 상 위로의 미분동형이라는 것, 역·합성·제한·가역 아핀 사상, 연결 열린집합 위에서 야코비 행렬식의 부호가 일정하다는 것을 진술한다."
requires: [real-function-space, function, function-composition, composition-preserves-injectivity-and-surjectivity, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, image-and-preimage, linear-map, matrix, matrix-vector-product, matrix-of-a-linear-map, invertible-matrix, invertible-linear-maps, determinant, determinant-of-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, continuity-in-metric-spaces, connected-space, zero-derivative-on-connected-open-set, total-derivative, chain-rule-for-total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, k-times-differentiable-inverse-function-theorem, nth-root, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "8 Definitions, G Global parametrizations, p.81, surfaces-def.tex:252–262; 8.10 Exercise, 8.11 Advanced exercise, p.81, surfaces-def.tex:263–268; Semisolutions 8.10, 8.11, p.194, sol-new.tex:1223–1239; Appendix A, G Multivariable calculus, A.25 Inverse function theorem, p.182, prelim.tex:662–675"
    checked: original
    note: "출처는 diffeomorphism 을 두 매끄러운 곡면 사이의 사상으로 정의한다(p.81: 매끄러운 매장 f : Σ → ℝ³ 이 모든 차트 s 에서 f ∘ s 가 regular 일 때 f 를 Σ 에서 Σ* = f(Σ) 로의 diffeomorphism 이라 한다). 이 항목은 ℝⁿ 의 두 열린집합 사이의 사상으로 정의하고 미분 횟수 k 를 이름에 적는다. 8.10 Exercise 는 diffeomorphism 의 역이 diffeomorphism 임을 보이라고 하고, 이 항목의 (3)의 (ii)가 열린집합판이다. 출처의 풀이(p.194)는 역함수 정리를 차트에서 쓰라고 한다. 8.11 Advanced exercise 는 평면의 열린집합 가운데 (a) 점 n 개의 여집합끼리, (b) 매끄러운 닫힌 곡선으로 둘러싸인 열린 볼록집합끼리, (c) 아무 두 열린 볼록집합끼리, (d) 열린 별 모양 집합끼리가 diffeomorphic 임을 보이라고 하고, 그 풀이(p.194)는 'diffeomorphism from one open subset of the plane to another' 라는 말로 이 항목과 같은 뜻의 낱말을 쓴다. 출처의 역함수 정리 A.25(p.182)는 국소판이고, 이 항목의 (2)가 쓰는 전역판은 이 사이트의 k번 연속미분가능한 역함수 정리 (3)이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$n$은 자연수이고 $k$는 $1$ 이상인 정수이다. $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 것이고 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주며, 열린집합은 [[open-set-in-metric-space]]의 것이다. 전단사와 역함수 $\varphi^{-1}$는 [[injective-surjective-bijective|단사, 전사, 전단사]]와 [[inverse-function|역관계와 역함수]]의 것이고, 합성은 [[function-composition|함수의 합성]]의 것이다. 미분가능과 전미분 $D\varphi(q)$는 [[total-derivative|전미분]], 가역 선형사상은 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]], 야코비 행렬 $[D\varphi(q)]$는 [[jacobian-matrix|야코비 행렬]], 행렬식은 [[determinant|행렬식]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다. 아래에서 $V$, $U$, $W$는 $\mathbb{R}^n$의 열린집합이다.

**미분동형.** 함수 $\varphi : V \to U$가 다음 셋을 모두 만족할 때 $\varphi$를 **$V$에서 $U$로의 $k$번 연속미분가능한 미분동형**(diffeomorphism)이라 한다.

- (가) $\varphi$는 전단사이다.
- (나) $\varphi$를 $V$에서 $\mathbb{R}^n$으로의 사상으로 본 것은 $k$번 연속미분가능하다.
- (다) 역함수 $\varphi^{-1} : U \to V$를 $U$에서 $\mathbb{R}^n$으로의 사상으로 본 것은 $k$번 연속미분가능하다.

미분동형에는 기호를 두지 않고, 미분 횟수 $k$를 늘 이름에 적는다.

다음이 성립한다.

1. (전미분) $\varphi : V \to U$가 $k$번 연속미분가능한 미분동형이고 $q \in V$라 하자. 그러면 $\varphi$는 $q$에서, $\varphi^{-1}$은 $\varphi(q)$에서 미분가능하고, $D\varphi(q)$는 가역이며
   $$
   D\varphi^{-1}(\varphi(q)) = D\varphi(q)^{-1}
   $$
   이다. 행렬로는 $[D\varphi^{-1}(\varphi(q))] = [D\varphi(q)]^{-1}$이고, $\det\,[D\varphi(q)] \ne 0$이며 $\det\,[D\varphi^{-1}(\varphi(q))] \cdot \det\,[D\varphi(q)] = 1$이다.
2. (판정)
   - (i) $f : V \to \mathbb{R}^n$이 $k$번 연속미분가능하고 단사이며 모든 $q \in V$에서 $Df(q)$가 가역이라 하자. 그러면 상 $f(V)$는 열린집합이고, $q$에서의 값이 $f(q)$인 함수 $V \to f(V)$는 $V$에서 $f(V)$로의 $k$번 연속미분가능한 미분동형이다.
   - (ii) 함수 $\varphi : V \to U$가 $V$에서 $U$로의 $k$번 연속미분가능한 미분동형인 것은 정확히 $\varphi$가 전단사이고, $V$에서 $\mathbb{R}^n$으로의 사상으로 보아 $k$번 연속미분가능하며, 모든 $q \in V$에서 $D\varphi(q)$가 가역일 때이다.
3. (만들기) $\varphi : V \to U$가 $k$번 연속미분가능한 미분동형이라 하자.
   - (i) (항등) $V$ 위의 항등함수 $i_V$는 $V$에서 $V$로의 $k$번 연속미분가능한 미분동형이다.
   - (ii) (역) $\varphi^{-1}$은 $U$에서 $V$로의 $k$번 연속미분가능한 미분동형이다.
   - (iii) (합성) $\psi : U \to W$가 $k$번 연속미분가능한 미분동형이면 $\psi \circ \varphi$는 $V$에서 $W$로의 $k$번 연속미분가능한 미분동형이고, 그 역함수는 $\varphi^{-1} \circ \psi^{-1}$이다.
   - (iv) (제한) $V'$이 $V$에 포함된 열린집합이면 $\varphi(V')$은 열린집합이고, $q \in V'$에서의 값이 $\varphi(q)$인 함수 $V' \to \varphi(V')$은 $k$번 연속미분가능한 미분동형이다.
   - (v) (낮은 차수) $r$이 $1 \le r \le k$인 정수이면 $\varphi$는 $r$번 연속미분가능한 미분동형이다.
4. (가역 아핀 사상) $A$가 [[invertible-matrix|가역]]인 $n \times n$ 행렬이고 $b \in \mathbb{R}^n$이면, $x$에서의 값이 $Ax + b$인 함수 $\mathbb{R}^n \to \mathbb{R}^n$은 모든 $k$에서 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 $k$번 연속미분가능한 미분동형이고, 그 역함수의 $y$에서의 값은 $T_A^{-1}(y - b)$이다. 여기서 $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 선형사상이다.
5. (행렬식의 부호) $V$가 연결 열린집합이고 $\varphi : V \to U$가 $k$번 연속미분가능한 미분동형이면, 모든 $q \in V$에서 $\det\,[D\varphi(q)] > 0$이거나, 모든 $q \in V$에서 $\det\,[D\varphi(q)] < 0$이다.
:::

:::english
Let $V$, $U$, $W$ be open subsets of $\mathbb{R}^n$ and $k \ge 1$. A bijection $\varphi : V \to U$ is a **$k$ times continuously differentiable diffeomorphism** from $V$ onto $U$ if $\varphi$ and $\varphi^{-1}$, viewed as maps into $\mathbb{R}^n$, are both $k$ times continuously differentiable.

1. (Derivative) For a diffeomorphism $\varphi$ and $q \in V$, $D\varphi(q)$ is invertible and $D\varphi^{-1}(\varphi(q)) = D\varphi(q)^{-1}$; the Jacobian matrices are inverse to each other and their determinants multiply to $1$.
2. (Criterion) A $k$ times continuously differentiable injective $f : V \to \mathbb{R}^n$ with $Df(q)$ invertible everywhere has open image and is a diffeomorphism onto $f(V)$. Hence a bijection $\varphi : V \to U$ is a diffeomorphism exactly when it is $k$ times continuously differentiable with invertible derivative everywhere.
3. (Constructions) Identities, inverses, composites and restrictions to open subsets of diffeomorphisms are diffeomorphisms; a $k$ times diffeomorphism is an $r$ times one for $1 \le r \le k$.
4. (Affine maps) For an invertible matrix $A$ and $b \in \mathbb{R}^n$, the map whose value at $x$ is $Ax + b$ is a diffeomorphism of $\mathbb{R}^n$ of every order.
5. (Sign) On a connected open set $V$, the Jacobian determinant of a diffeomorphism is everywhere positive or everywhere negative.
:::

## 직관

두 열린집합 사이의 미분동형은 한쪽을 다른 쪽으로 찢거나 접지 않고 매끄럽게 옮기는 좌표 바꾸기입니다. 가는 쪽과 돌아오는 쪽이 모두 미분가능해야 한다는 것이 핵심입니다. 돌아오는 쪽이 미분가능하면 연쇄법칙에 의해 두 전미분이 서로의 역이 되므로, 가는 쪽의 전미분은 어디서나 가역이어야 합니다((1)). 거꾸로 이 조건과 단사만 있으면 역함수 정리가 돌아오는 쪽의 미분가능을 줍니다((2)).

미분동형의 야코비 행렬식은 $0$이 되지 않으므로, 연결된 영역 위에서는 부호를 바꿀 수 없습니다((5)). 부호가 양수이면 방향을 지키고 음수이면 뒤집는 좌표 바꾸기입니다. 연결이 아니면 조각마다 부호가 달라도 됩니다(확인 질문).

## 증명

:::idea
(1)은 $\varphi^{-1} \circ \varphi$와 $\varphi \circ \varphi^{-1}$이 항등사상이라는 것에 연쇄법칙을 쓴 것이다. (2)는 k번 연속미분가능한 역함수 정리의 전역판 (3)이다. (3)은 합성의 규칙과 (2)에서, (4)는 아핀 사상의 규칙에서 나온다. (5)는 야코비 행렬식이 연속이고 $0$이 아니므로, 양수인 점 전체와 음수인 점 전체가 서로 만나지 않는 두 열린집합이라는 것과 연결의 정의에서 나온다.
:::

:::proof
**(1).** [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)에 의해 $\varphi$와 $\varphi^{-1}$은 연속미분가능하고, [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 각자의 정의역의 모든 점에서 미분가능하다. 모든 $x \in V$에서 $\varphi(x) \in U$이므로 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 $\varphi^{-1} \circ \varphi : V \to \mathbb{R}^n$은 $q$에서 미분가능하고 그 전미분은 $S \circ T$이다. 여기서 $T = D\varphi(q)$, $S = D\varphi^{-1}(\varphi(q))$로 쓴다. [[inverse-function|역관계와 역함수]]에 의해 모든 $x \in V$에서 $\varphi^{-1}(\varphi(x)) = x$이므로, $\varphi^{-1} \circ \varphi$는 항등 선형사상 $i_{\mathbb{R}^n}$을 $V$로 제한한 사상이고 [[total-derivative|전미분]]의 (3)에 의해 그 전미분은 모든 점에서 $i_{\mathbb{R}^n}$이다. 따라서 $S \circ T = i_{\mathbb{R}^n}$이다. 같은 논법을 $\varphi \circ \varphi^{-1} : U \to \mathbb{R}^n$과 점 $\varphi(q)$에 쓰면, $\varphi^{-1}(\varphi(q)) = q$이므로 $T \circ S = i_{\mathbb{R}^n}$이다.

$Th = 0_{\mathbb{R}^n}$이면 $h = S(Th) = S(0_{\mathbb{R}^n}) = 0_{\mathbb{R}^n}$이므로($S$는 [[linear-map|선형사상]]이다) $T$는 단사이고, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 가역이다. 그러면 $S = T^{-1} \circ (T \circ S) = T^{-1}$이다. 행렬에 대해서는 연쇄법칙의 (3)과 [[matrix-of-a-linear-map|선형사상의 행렬]]의 (5)에 의해 $[S][T] = [S \circ T] = [i_{\mathbb{R}^n}] = I_n$이고 같은 이유로 $[T][S] = I_n$이므로, [[invertible-matrix|가역행렬과 역행렬]]의 정의에 의해 $[S] = [T]^{-1}$이다. [[determinant-of-product|곱의 행렬식]]의 (1)과 [[determinant|행렬식]]의 (1)(단위행렬의 행렬식은 $1$)에 의해 $\det\,[S] \cdot \det\,[T] = \det I_n = 1$이므로 $\det\,[T] \ne 0$이다.

**(2).** (i) [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (3)을 $f$에 쓰면 $f(V)$는 열린집합이고, 함수 $V \to f(V)$는 전단사이며 그 역함수 $g$를 $f(V)$에서 $\mathbb{R}^n$으로의 사상으로 보면 $k$번 연속미분가능하다. 미분동형의 세 조건이 모두 성립한다.

(ii) $\varphi$가 미분동형이면 정의의 (가), (나)와 (1)에 의해 세 조건이 성립한다. 거꾸로 세 조건이 성립하면 $\varphi$는 단사이므로 (i)에 의해 함수 $V \to \varphi(V)$는 미분동형이고, $\varphi$가 전사이므로 $\varphi(V) = U$이다.

**(3).** (i) $i_V$는 전단사이고 자기 자신이 역함수이다. $x$에서의 값이 $x$인 사상은 아핀 사상이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)에 의해 모든 차수로 연속미분가능하다.

(ii) $\varphi^{-1}$은 전단사이고 그 역함수는 $\varphi$이다([[bijective-iff-inverse-is-a-function|전단사일 조건]]). 정의의 (나)와 (다)가 자리를 바꿀 뿐이다.

(iii) [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]에 의해 $\psi \circ \varphi : V \to W$는 전단사이다. $x \in V$와 $w \in W$에 대하여 $\psi(\varphi(x)) = w$인 것은 정확히 $\varphi(x) = \psi^{-1}(w)$일 때이고, 곧 $x = \varphi^{-1}(\psi^{-1}(w))$일 때이므로 그 역함수는 $\varphi^{-1} \circ \psi^{-1}$이다. 규칙의 (5)를 $\varphi$와 $\psi$(모든 $x \in V$에서 $\varphi(x) \in U$), $\psi^{-1}$과 $\varphi^{-1}$(모든 $w \in W$에서 $\psi^{-1}(w) \in U$)에 쓰면 두 합성은 $k$번 연속미분가능하다.

(iv) $\varphi$를 $V'$으로 제한한 사상은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (3)에 의해 $k$번 연속미분가능하고, 단사이며, 전미분의 (4)의 (i)과 (1)에 의해 모든 $q \in V'$에서 그 전미분 $D\varphi(q)$가 가역이다. (2)의 (i)에 의해 $\varphi(V')$은 열린집합이고 함수 $V' \to \varphi(V')$은 미분동형이다.

(v) [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (ii)를 $\varphi$와 $\varphi^{-1}$에 쓴다.

**(4).** $f(x) = Ax + b$로 쓰면 $f(x) = T_A x + b$이고 $T_A$는 선형사상이므로, 규칙의 (1)에 의해 $f$는 모든 $k$에서 $k$번 연속미분가능하며 전미분의 (3)에 의해 모든 점에서 $Df(x) = T_A$이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $[T_A] = A$는 가역이므로 가역 선형사상의 (1)에 의해 $T_A$는 가역, 곧 전단사이다. 따라서 $f(x) = f(x')$이면 $T_A(x - x') = 0_{\mathbb{R}^n}$이어서 $x = x'$이고, $y \in \mathbb{R}^n$이면 $x = T_A^{-1}(y - b)$에서 $f(x) = y$이다. $f$는 전단사이고 역함수의 $y$에서의 값은 $T_A^{-1}(y - b)$이다. [[open-set-in-metric-space]]의 (1)에 의해 $\mathbb{R}^n$은 열린집합이므로, (2)의 (ii)에 의해 $f$는 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 $k$번 연속미분가능한 미분동형이다.

**(5).** 이 증명에서 $\Delta(q) = \det\,[D\varphi(q)]$로 쓴다(이 증명 안에서만 쓰는 글자이다). $\varphi$는 $k \ge 1$이므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (ii)에 의해 $1$번 연속미분가능하고, 규칙의 (9)를 차수 $0$으로 쓰면 $\Delta : V \to \mathbb{R}$는 연속이고, (1)에 의해 모든 $q \in V$에서 $\Delta(q) \ne 0$이다. $A_+ = \{q \in V : \Delta(q) > 0\}$, $A_- = \{q \in V : \Delta(q) < 0\}$이라 하자.

$A_+$가 $\mathbb{R}^n$의 열린집합임을 보인다. $p \in A_+$이면 $\varepsilon = \Delta(p) > 0$이고, [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\delta$가 있어 $\lVert q - p \rVert < \delta$인 모든 $q \in V$에서 $|\Delta(q) - \Delta(p)| < \varepsilon$, 따라서 $\Delta(q) > 0$이다. $V$가 열린집합이므로 $B(p, \rho) \subseteq V$인 양수 $\rho$가 있다([[open-ball]]). $\delta$와 $\rho$ 가운데 작은 쪽(같으면 그 값)을 $r$이라 하면 $B(p, r) \subseteq A_+$이다. 같은 논법($\varepsilon = -\Delta(p)$)으로 $A_-$도 열린집합이다.

$A_+ \cap A_- = \emptyset$이고, $\Delta$가 $0$이 되지 않으므로 $V \subseteq A_+ \cup A_-$이다. $V$는 연결 부분집합이므로 [[connected-space|연결공간]]의 (4)의 (i)에 의해 $V \subseteq A_+$이거나 $V \subseteq A_-$이다. $\blacksquare$
:::

## 예시와 반례

:::example[역이 다항식으로 주어지는 미분동형]
$\varphi(q) = (q_1,\ q_2 + q_1^2)$로 정한 $\varphi : \mathbb{R}^2 \to \mathbb{R}^2$는 $\psi(y) = (y_1,\ y_2 - y_1^2)$로 정한 $\psi$와 함께 $\psi(\varphi(q)) = q$, $\varphi(\psi(y)) = y$를 만족하므로 전단사이고 $\varphi^{-1} = \psi$이다. 두 사상의 성분은 좌표 함수의 곱과 합이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 모든 $k$에서 $k$번 연속미분가능하다. 따라서 $\varphi$는 모든 $k$에서 $\mathbb{R}^2$에서 $\mathbb{R}^2$로의 $k$번 연속미분가능한 미분동형이다. 야코비 행렬과 그 행렬식은
$$
\begin{gathered}
[D\varphi(q)] = \begin{pmatrix} 1 & 0 \\ 2q_1 & 1 \end{pmatrix}, \\
\det\,[D\varphi(q)] = 1
\end{gathered}
$$
이고, (5)대로 부호가 일정하다.
:::

:::counterexample[전단사이고 미분가능하지만 미분동형이 아닌 사상]
$\varphi(q) = (q_1^3,\ q_2)$로 정한 $\varphi : \mathbb{R}^2 \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능하고 전단사이다. 실수 $t$와 $t^3$은 부호가 같으므로, $s \ge 0$이면 $t^3 = s$인 실수 $t$는 [[nth-root|n제곱근]]의 (1)에 의해 $\sqrt[3]{s}$ 하나뿐이고, $s < 0$이면 $-\sqrt[3]{-s}$ 하나뿐이다. 그러나 $[D\varphi(q)]$의 대각성분은 $3q_1^2$과 $1$이어서 $\det\,[D\varphi(q)] = 3q_1^2$이고, $q_1 = 0$인 점에서 $0$이다. (1)에 의해 $\varphi$는 어떤 $k$에서도 미분동형이 아니다. 전단사이고 $k$번 연속미분가능하다는 것만으로는 정의의 (다)가 따라 나오지 않는다.
:::

:::counterexample[전미분은 늘 가역이지만 단사가 아닌 사상]
$V = \{q \in \mathbb{R}^2 : q_1 > 0\}$은 열린집합이다($q \in V$이면 $B(q, q_1) \subseteq V$). $\varphi(q) = (q_1 \cos q_2,\ q_1 \sin q_2)$로 정한 $\varphi : V \to \mathbb{R}^2$는 모든 $k$에서 $k$번 연속미분가능하고([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)과 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (2). 편도함수는 규칙의 (6)의 식과 [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)으로 계산한다)
$$
\begin{gathered}
[D\varphi(q)] = \begin{pmatrix} \cos q_2 & -q_1 \sin q_2 \\ \sin q_2 & q_1 \cos q_2 \end{pmatrix}, \\
\det\,[D\varphi(q)] = q_1 > 0
\end{gathered}
$$
이므로([[cosine-and-sine|코사인과 사인]]의 (4)) 모든 점에서 전미분이 가역이다. 그러나 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\varphi((q_1, q_2 + 2\pi)) = \varphi(q)$이므로 $\varphi$는 단사가 아니고, $V$에서 그 상으로의 미분동형이 아니다. (2)의 (i)에서 단사 가정을 뺄 수 없다.
:::

## 확인 질문

:::check[연결이 아닌 열린집합 위의 미분동형은 행렬식의 부호가 일정한가?]
그렇지 않을 수 있다. $V = B((0, 0), 1) \cup B((3, 0), 1)$이고, $\varphi$가 첫째 원판에서는 항등, 둘째 원판에서는 $(q_1, -q_2)$라 하자. 두 원판의 상은 다시 그 두 원판이고 서로 만나지 않으므로 $\varphi : V \to V$는 전단사이고 자기 자신이 역이다. 원판마다 아핀 사상이므로 모든 차수로 연속미분가능하다. 행렬식은 첫째 원판에서 $1$, 둘째 원판에서 $-1$이다. (5)에는 연결 가정이 필요하다.
:::

:::check[$\varphi : V \to U$가 $k$번 연속미분가능한 미분동형이면 $\varphi^{-1}$의 야코비 행렬식은 무엇인가?]
(1)에 의해 $y \in U$에서 $\det\,[D\varphi^{-1}(y)] = \bigl(\det\,[D\varphi(\varphi^{-1}(y))]\bigr)^{-1}$이다. 예를 들어 역이 다항식으로 주어지는 미분동형에서는 늘 $1$이다.
:::
