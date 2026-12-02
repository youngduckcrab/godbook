---
title: 연속미분가능한 사상
title_en: Continuously Differentiable Map
aliases: [ℝⁿ 위의 연속미분가능, 다변수 연속미분가능, continuously differentiable map]
kind: definition
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: ℝⁿ 의 열린집합 U 위의 사상 f 가 U 에서 미분가능하고 전미분 Df 가 연산자 노름 거리에 대해 연속일 때 연속미분가능하다고 한다. 이것은 모든 편도함수가 U 위에서 있고 연속인 것과 같고, 성분마다 판정할 수 있으며, 연속미분가능한 사상은 연속이다. 한 변수에서는 곡선과 실함수의 연속미분가능과 같다.
requires: [interval, derivative, continuously-differentiable, real-function-space, standard-basis, metric-space-examples, open-set-in-metric-space, continuous-map, continuity-agrees-with-analysis, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, operator-norm, operator-norm-properties, continuity-into-linear-maps, curves-and-mean-value-inequality, total-derivative, derivative-in-one-variable-and-total-derivative, differentiable-implies-continuous-in-rn, differentiation-rules-in-rn, partial-derivative, jacobian-matrix, partial-derivatives-without-differentiability, continuous-partials-imply-differentiable]
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.4절 8.4.2소절 Continuously differentiable functions, Definition 8.4.5, Proposition 8.4.6, Corollary 8.4.7 (p.48–49); 8.4.3소절 연습문제 8.4.2, 8.4.9 (p.50); 8.3.5소절 연습문제 8.3.6 (p.44); 8.2절 8.2.2소절 Matrices, Proposition 8.2.7 과 그 뒤 문단 (p.26); 8.3절 8.3.2소절 Partial derivatives, Proposition 8.3.9 뒤 문단 (p.40); 8.6절 Higher order derivatives, Definition 8.6.1 과 그 뒤 문단 (p.60)"
    checked: original
    note: "정의는 출처 Definition 8.4.5(p.48: U ⊂ ℝⁿ 이 열려 있을 때 f 가 미분가능하고 f′ : U → L(ℝⁿ, ℝᵐ) 이 연속이면 f 를 continuously differentiable, 또는 C¹(U) 라 한다)와 같다. 이 사이트는 기호 C¹(U) 를 두지 않는다. (1)은 출처 Proposition 8.4.6(p.48)이고, 출처는 Proposition 8.3.9 뒤 문단(p.40)에서도 f′ 이 연속인 것은 정확히 모든 ∂f_k/∂x_j 가 연속일 때라고 적는다. 출처는 그 증명에서 f′ 의 연속과 행렬 성분의 연속을 오가며 번호를 적지 않는데, 그 사실은 출처 Proposition 8.2.7 뒤 문단(p.26: 연산자값 함수가 연속인 것은 정확히 성분의 nm-튜플이 연속일 때)에 있다. 출처는 거꾸로 방향을 n 에 대한 귀납으로 증명하고 바탕 n = 1 은 연습문제 8.4.9(p.50)로 둔다. (4)의 (i)은 그 연습문제(n = 1 이고 편도함수가 있고 연속이면 벡터값 f 가 연속미분가능함을 보여라)와 같은 발상이다. 이 항목은 ⇒ 를 선형사상값 함수의 성분 판정으로, ⇐ 를 '편도함수가 연속이면 미분가능'의 (3)으로 증명한다. 출처 Definition 8.6.1(p.60)은 실숫값 함수의 C^k 를 k계까지의 편도함수가 모두 있고 연속인 것으로 정의하고, 바로 뒤에서 C¹ 이 Proposition 8.4.6 에 의해 앞의 정의와 같다고 적는다. 이 강의 5단원의 '두 번 연속미분가능'은 모든 일계 편도함수가 있고 연속이라는 조건을 품으므로 (1)에 의해 이 항목의 뜻으로 연속미분가능하다. 예시 '성분이 곱인 사상'은 출처 Corollary 8.4.7(p.49: 여러 변수의 다항식은 연속미분가능하다)과 같은 결론을 좌표의 곱으로 된 한 사상에서 본 것이다. 반례 '원점에서 미분가능하지 않아 연속미분가능하지 않은 함수'는 출처 연습문제 8.4.2(p.50: xy/(x² + y²) 의 편도함수를 모든 점에서 구하고 그것이 연속이 아님을 보여라)와 같이 편도함수가 있어도 연속미분가능하지 않은 예를 보이고, 원점에서 연속이며 모든 방향으로 미분가능하지만 미분가능하지 않다는 점에서 출처 연습문제 8.3.6(p.44: x²y/(x² + y²))과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "5.3 Partial Derivatives and the Differential, Theorem 5.3.10 뒤 문단, trench_real_analysis.tex:23361–23366; 6.2 Continuity and Differentiability of Transformations, Theorem 6.2.4 뒤 문단, tex:27473–27477"
    checked: original
    note: "출처는 실숫값 함수(tex:23361)와 사상(tex:27473)에 대하여, 집합 S 가 편도함수들이 연속인 열린집합에 포함될 때 f 가 S 위에서 continuously differentiable 이라고 정의한다. 열린집합 U 위에서는 이 항목의 (1)에 의해 같은 뜻이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 주장 대조, 경계 문장). 자기 검토에서 근거 없는 반례 문장·제목, ‖x‖ 의 원점에서 거짓이던 직관 문장 둘, 기호 겹침(J₁, ι)을 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, $\mathbb{R}$에는 보통 거리를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (1), (3))를 주고, $L(\mathbb{R}^n, \mathbb{R}^m)$에는 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (4)의 연산자 노름 거리를 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 미분가능, 미분가능한 사상, 전미분 $Df$, 실숫값 함수 $g$에 대한 $ge_1$은 [[total-derivative|전미분]]의 것이고, 성분 함수 $f_k$와 편도함수 $\partial_j f_k$, $\partial_j f$, $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이다.

**연속미분가능.** 사상 $f : U \to \mathbb{R}^m$이 **연속미분가능하다**(continuously differentiable)는 것은 정확히 $f$가 $U$에서 미분가능하고 전미분 $Df : U \to L(\mathbb{R}^n, \mathbb{R}^m)$이 연속일 때이다. 실숫값 함수 $g : U \to \mathbb{R}$가 연속미분가능하다는 것은 정확히 $ge_1 : U \to \mathbb{R}^1$이 연속미분가능할 때이다. 구간 위의 실함수의 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이고 곡선의 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이며, 아래 (4)가 이 셋을 잇는다.

다음이 성립한다.

1. (편도함수로 판정) $f : U \to \mathbb{R}^m$에 대하여 다음 셋은 서로 같다.
   - (가) $f$는 연속미분가능하다.
   - (나) 모든 $k \in \{1, \dots, m\}$와 $j \in \{1, \dots, n\}$에서 $U$의 모든 점에서 $\partial_j f_k$가 있고, 함수 $\partial_j f_k : U \to \mathbb{R}$가 연속이다.
   - (다) 모든 $j \in \{1, \dots, n\}$에서 $U$의 모든 점에서 $\partial_j f$가 있고, 함수 $\partial_j f : U \to \mathbb{R}^m$이 연속이다.

   실숫값 함수 $g : U \to \mathbb{R}$가 연속미분가능한 것은 정확히 모든 $j$에서 $U$의 모든 점에서 $\partial_j g$가 있고 $\partial_j g : U \to \mathbb{R}$가 연속일 때이다.
2. (성분) $f : U \to \mathbb{R}^m$이 연속미분가능한 것은 정확히 모든 $k \in \{1, \dots, m\}$에서 성분 함수 $f_k : U \to \mathbb{R}$가 연속미분가능할 때이다.
3. (연속) 연속미분가능한 사상 $f : U \to \mathbb{R}^m$과 연속미분가능한 실숫값 함수 $g : U \to \mathbb{R}$는 연속이다.
4. (한 변수) $I$가 구간이고 $\mathbb{R}$의 열린집합이라 하자. 옮긴 집합 $U_I = \{te_1 : t \in I\} \subseteq \mathbb{R}^1$과, 곡선 $\gamma : I \to \mathbb{R}^m$과 실함수 $u : I \to \mathbb{R}$를 옮긴 사상 $\hat{\gamma} : U_I \to \mathbb{R}^m$, $\hat{u} : U_I \to \mathbb{R}$는 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 것이다($U_I$는 그 항목의 (1)의 (i)에 의해 열린집합이다).
   - (i) 곡선 $\gamma$가 연속미분가능한 것은 정확히 $\hat{\gamma}$가 연속미분가능할 때이다.
   - (ii) 실함수 $u$가 연속미분가능한 것은 정확히 $\hat{u}$가 연속미분가능할 때이다.
:::

:::english
$m$ and $n$ are natural numbers. $\mathbb{R}^n$ and $\mathbb{R}^m$ carry the euclidean metric, $\mathbb{R}$ the standard metric, subsets the subspace metric, and $L(\mathbb{R}^n, \mathbb{R}^m)$ the operator norm metric of (4) in the entry on properties of the operator norm. Continuity is as in the entry on continuous maps between topological spaces. Differentiability, differentiable maps, the total derivative $Df$, and for a real-valued function $g$ the map $ge_1$ are as in the total derivative entry, and the component functions $f_k$ and the partial derivatives $\partial_j f_k$, $\partial_j f$, $\partial_j g$ are as in the entry on partial and directional derivatives. Below, $U$ is an open subset of $\mathbb{R}^n$.

**Continuous differentiability.** A map $f : U \to \mathbb{R}^m$ is **continuously differentiable** exactly when $f$ is differentiable on $U$ and the total derivative $Df : U \to L(\mathbb{R}^n, \mathbb{R}^m)$ is continuous. A real-valued function $g : U \to \mathbb{R}$ is continuously differentiable exactly when $ge_1 : U \to \mathbb{R}^1$ is continuously differentiable. Continuous differentiability of real functions on intervals is as in the entry on continuously differentiable functions, and that of curves is as in the entry on derivatives of curves; (4) below connects the three.

The following hold.

1. (Test by partial derivatives) For $f : U \to \mathbb{R}^m$ the following three are equivalent.
   - (a) $f$ is continuously differentiable.
   - (b) For all $k \in \{1, \dots, m\}$ and $j \in \{1, \dots, n\}$, $\partial_j f_k$ exists at every point of $U$ and the function $\partial_j f_k : U \to \mathbb{R}$ is continuous.
   - (c) For all $j \in \{1, \dots, n\}$, $\partial_j f$ exists at every point of $U$ and the function $\partial_j f : U \to \mathbb{R}^m$ is continuous.

   A real-valued function $g : U \to \mathbb{R}$ is continuously differentiable exactly when, for every $j$, $\partial_j g$ exists at every point of $U$ and $\partial_j g : U \to \mathbb{R}$ is continuous.
2. (Components) $f : U \to \mathbb{R}^m$ is continuously differentiable exactly when every component function $f_k : U \to \mathbb{R}$, $k \in \{1, \dots, m\}$, is continuously differentiable.
3. (Continuity) A continuously differentiable map $f : U \to \mathbb{R}^m$ and a continuously differentiable real-valued function $g : U \to \mathbb{R}$ are continuous.
4. (One variable) Let $I$ be an interval that is an open subset of $\mathbb{R}$. The transported set $U_I = \{te_1 : t \in I\} \subseteq \mathbb{R}^1$ and, for a curve $\gamma : I \to \mathbb{R}^m$ and a real function $u : I \to \mathbb{R}$, the transported maps $\hat{\gamma} : U_I \to \mathbb{R}^m$, $\hat{u} : U_I \to \mathbb{R}$ are as in the entry on one-variable derivatives and total derivatives ($U_I$ is open by (1)(i) of that entry).
   - (i) The curve $\gamma$ is continuously differentiable exactly when $\hat{\gamma}$ is continuously differentiable.
   - (ii) The real function $u$ is continuously differentiable exactly when $\hat{u}$ is continuously differentiable.
:::

## 직관

미분가능하다는 것은 점마다 그 점 둘레를 어림하는 선형사상 $Df(x)$가 있다는 것이고, 연속미분가능하다는 것은 그 선형사상이 점을 조금 옮길 때 조금만 바뀐다는 것입니다. 지도의 비유로는 땅이 점마다 평평한 경사면처럼 보일 뿐 아니라, 가까운 두 점에서 본 경사면의 기울기도 서로 가깝다는 뜻입니다. 기울기가 가깝다는 것을 재는 자가 연산자 노름 거리입니다.

선형사상의 가까움은 행렬의 성분의 가까움과 같으므로, 이 조건은 결국 편도함수들이 연속이라는 조건입니다((1)). 게다가 [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]에 의해 편도함수가 모두 있고 연속이기만 하면 미분가능성은 저절로 따라옵니다. 그래서 실제로 연속미분가능을 확인할 때는 편도함수를 계산해 그것들이 연속인지 봅니다.

이 사이트에는 이미 구간 위의 실함수와 곡선에 "연속미분가능"이라는 말이 있습니다. (4)는 한 변수에서 세 뜻이 모두 같다는 것을 보여 줘서, 같은 말이 두 가지로 정의된 것이 아님을 확인합니다.

## 성질의 증명

:::proof
"편도함수 연속 정리 (n)"은 [[continuous-partials-imply-differentiable|편도함수가 연속이면 미분가능]]의 번호, "야코비 (n)"은 [[jacobian-matrix|야코비 행렬]]의 번호, "성분 연속 (n)"은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 번호, "선형사상값 연속 (n)"은 [[continuity-into-linear-maps|선형사상값 함수의 연속과 성분]]의 번호, "옮김 (n)"은 [[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 번호이다.

**(1).** (나)와 (다)가 같다는 것: 편도함수 항목의 정의에 의해 $x \in U$에서 $\partial_j f(x)$가 있는 것은 정확히 모든 $k$에서 $\partial_j f_k(x)$가 있을 때이고, 이때 $\partial_j f(x)$의 $k$에서의 값은 $\partial_j f_k(x)$이다. 곧 $\partial_j f : U \to \mathbb{R}^m$의 $k$번째 성분 함수는 $\partial_j f_k$이고, 성분 연속 (1)에 의해 $\partial_j f$가 연속인 것은 정확히 모든 $\partial_j f_k$가 연속일 때이다.

(가)에서 (나): $f$가 $U$에서 미분가능하므로 야코비 (2)에 의해 모든 $x \in U$에서 모든 $\partial_j f_k(x)$가 있고 $[Df(x)]$의 $(k, j)$ 성분은 $\partial_j f_k(x)$이다. 곧 선형사상값 연속의 머리말의 뜻으로 $Df$의 $(k, j)$ 성분 함수는 $\partial_j f_k : U \to \mathbb{R}$이다. $Df$가 연속이므로 선형사상값 연속 (2)에 의해 이 성분 함수들은 연속이다.

(나)에서 (가): 편도함수 연속 정리 (3)에 의해 $f$는 $U$에서 미분가능하고 $Df$는 연속이다.

실숫값 함수: $ge_1$의 첫째 성분 함수는 $g$이므로 편도함수 항목의 정의에 의해 $U$의 모든 점 $x$에서 $\partial_j (ge_1)_1(x)$가 있는 것은 정확히 $\partial_j g(x)$가 있을 때이고 두 값은 같다. 앞의 것을 $f = ge_1$, $m = 1$에 쓰면 된다.

**(2).** $f_k$가 연속미분가능하다는 것은 정의에 의해 $f_k e_1$이 그렇다는 것이고, $f_k e_1$의 하나뿐인 성분 함수는 $f_k$이다. (1)의 실숫값 함수의 문장에 의해, 모든 $f_k$가 연속미분가능한 것은 정확히 모든 $k$, $j$에서 $\partial_j f_k$가 $U$ 위에서 있고 연속일 때이고, (1)에 의해 이것은 정확히 $f$가 연속미분가능할 때이다.

**(3).** 연속미분가능한 $f$는 $U$에서 미분가능하므로 [[differentiable-implies-continuous-in-rn|전미분가능하면 연속]]의 (2)에 의해 연속이다. $g$가 연속미분가능하면 $g$는 $U$에서 미분가능하므로(전미분의 정의) 같은 항목의 (3)에 의해 $U$의 모든 점에서 연속이다.

**(4).** 아래에서 $t$에서의 값이 $te_1$인 함수를 $I$에서 $U_I$로의 함수 $\kappa$로 본다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 모든 $t, s \in I$에서 $\lVert \kappa(t) - \kappa(s) \rVert = |t - s|$이고, 옮김 (1)의 (i)에 의해 $\kappa$는 $U_I$ 위로의 전단사이므로, $\kappa$는 부분공간 거리를 준 $I$에서 $U_I$로의 거리를 보존하는 전단사이다. 그래서 그 항목의 (1)의 (vi)에 의해, 함수 $k$가 $U_I$에서 정의되어 있으면 $k$가 $te_1$에서 연속인 것은 정확히 $k \circ \kappa$가 $t$에서 연속일 때이다. 이것을 아래에서 "옮겨 보기"라 부른다.

(i): [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (5)에 의해 $\gamma$가 연속미분가능한 것은 정확히 $\gamma$가 $I$에서 미분가능하고 $\gamma' : I \to \mathbb{R}^m$이 연속일 때이다. 옮김 (2)의 (ii)에 의해 $\gamma$가 $I$에서 미분가능한 것은 정확히 $\hat{\gamma}$가 $U_I$에서 미분가능할 때이고, 그때 모든 $t \in I$에서 $D\hat{\gamma}(te_1)e_1 = \gamma'(t)$이다. 따라서 $D\hat{\gamma}$의 첫째(하나뿐인) 열 함수 $c(x) = D\hat{\gamma}(x)e_1$은 $c \circ \kappa = \gamma'$을 만족한다. 선형사상값 연속 (3)에 의해 $D\hat{\gamma}$가 연속인 것은 정확히 $c$가 연속일 때이고, 옮겨 보기를 $U_I$의 모든 점에서 쓰면 그것은 정확히 $\gamma'$이 연속일 때이다.

(ii): [[continuously-differentiable|연속미분가능한 함수]]의 정의에 의해 $u$가 연속미분가능한 것은 정확히 $u$가 $I$에서 미분가능하고 도함수 $u'$이 연속함수일 때이다. 옮김 (3)에 의해 $u$가 $I$에서 미분가능한 것은 정확히 $\hat{u}$가 $U_I$에서 미분가능할 때이고, 그때 모든 $t \in I$와 $h \in \mathbb{R}^1$에서 $D(\hat{u}e_1)(te_1)h = u'(t)h_1e_1$이다. $h = e_1$을 넣으면 $1 \times 1$ 행렬 $[D(\hat{u}e_1)(te_1)]$의 성분은 $u'(t)$이므로, $D(\hat{u}e_1)$의 $(1, 1)$ 성분 함수 $c$는 $c \circ \kappa = u'$을 만족한다. 선형사상값 연속 (2)와 옮겨 보기에 의해 $D(\hat{u}e_1)$가 연속인 것은 정확히 $u' : I \to \mathbb{R}$가 위상의 뜻으로 연속일 때이고, [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (3)에 의해 이것은 해석학 입문의 뜻으로 연속함수일 때이다. 정의에 의해 $\hat{u}$가 연속미분가능한 것은 $\hat{u}e_1$이 그런 것이므로 결론이 나온다.
:::

## 예시와 반례

:::example[성분이 곱인 사상]
$f(x) = (x_1 x_2,\ x_1 x_1 x_3)$로 정한 $f : \mathbb{R}^3 \to \mathbb{R}^2$를 생각합니다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5), (6)에 의해 모든 점에서 편도함수가 있고

$$
\begin{aligned}
\partial_1 f(x) &= (x_2,\ 2x_1 x_3), \\
\partial_2 f(x) &= (x_1,\ 0), \\
\partial_3 f(x) &= (0,\ x_1 x_1)
\end{aligned}
$$

입니다. 성분들은 좌표 함수와 상수의 곱과 합이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)와 (4)의 (i)에 의해 연속이고, (1)의 (나)에 의해 $f$는 연속미분가능합니다.
:::

:::counterexample[원점에서 미분가능하지 않아 연속미분가능하지 않은 함수]
[[partial-derivatives-without-differentiability|방향 미분계수가 모두 있어도 미분가능하지 않은 예]]의 함수 $g$, 곧 $x \ne 0$이면 $g(x) = x_1^3 (x_1^2 + x_2^2)^{-1}$이고 $g(0) = 0$인 $g : \mathbb{R}^2 \to \mathbb{R}$를 봅니다. 그 항목의 (1), (2)에 의해 $g$는 원점에서 연속이고 모든 방향으로 미분가능하지만, (3)에 의해 원점에서 미분가능하지 않습니다. 정의에 의해 연속미분가능한 함수는 $\mathbb{R}^2$의 모든 점에서 미분가능해야 하므로 $g$는 연속미분가능하지 않습니다. 따라서 (1)에 의해, 두 편도함수가 $\mathbb{R}^2$의 모든 점에서 있다면 그 가운데 하나는 연속이 아닙니다.
:::

## 확인 질문

:::check[구간 $(0, 2)$ 위의 실함수 $u(t) = t^3$을 옮긴 $\hat{u}$는 연속미분가능한가?]
그렇습니다. $(0, 2)$는 $\mathbb{R}$의 열린집합인 구간이고([[derivative-in-one-variable-and-total-derivative|1변수 미분과 전미분의 일치]]의 (1)의 (iii)), [[continuously-differentiable|연속미분가능한 함수]]의 (4)와 (2)에 의해 $u$는 연속미분가능합니다. (4)의 (ii)에 의해 $\hat{u}$도 연속미분가능합니다.
:::

:::check[$f : U \to \mathbb{R}^m$이 연속미분가능하면 $x$에서의 값이 $[Df(x)]$의 $(1, 1)$ 성분인 함수 $U \to \mathbb{R}$는 무엇이고 연속인가?]
[[jacobian-matrix|야코비 행렬]]의 (2)에 의해 그 함수는 $\partial_1 f_1$이고, (1)의 (나)에 의해 연속입니다.
:::
