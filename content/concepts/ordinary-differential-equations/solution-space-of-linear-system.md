---
title: 선형 연립 방정식의 해 공간
title_en: The Solution Space of a Linear System
aliases: [해 공간, 동차 선형 연립 방정식의 해 공간, 해의 일차독립, solution space of a linear system, superposition and dimension]
kind: theorem
field: ordinary-differential-equations
msc: ["34A30"]
level: undergrad
summary: "구간 I 위의 곡선 전체는 시각마다의 합과 실수배로 벡터공간이고, 동차 선형 연립 방정식 x′ = A(t)x 의 I 위의 해 전체는 그 부분공간이다. 한 시각의 값으로 보내는 사상이 해 공간에서 ℝⁿ 으로 가는 동형사상이므로 해 공간의 차원은 n 이고, 해들이 일차독립인 것은 정확히 어느 한 시각에서 그 값들이 일차독립일 때이며 그때 모든 시각에서 그렇다."
requires: [set, function, interval, real-function-space, vector-space, vector-space-basic-properties, subspace, linear-map, finite-sum-of-vectors, linear-combination-and-span, linear-independence, basis, basis-iff-independent-and-spanning, dimension, independent-and-spanning-bounds, isomorphism, isomorphism-and-bases, isomorphic-iff-equal-dimension, standard-basis, matrix, matrix-vector-product, matrix-valued-functions, curves-and-mean-value-inequality, continuity-of-maps-into-rn, system-of-first-order-equations, linear-system-existence-and-uniqueness]
proof: full
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "3.4절 General linear first-order systems, 식 (3.80)–(3.82) 와 그 앞 문단 (p.81), Theorem 3.10 (p.82)"
    checked: original
    note: "출처 p.81 은 해의 일차결합이 다시 해이므로 해 전체가 벡터공간을 이룬다고 적고, 초깃값 x₀ 의 해를 표준기저 δⱼ 의 해들의 일차결합 (3.80) 으로 써서 x₀ 에서 해로 가는 선형 대응 (3.82) 을 얻는다. Theorem 3.10(p.82)은 해들이 n 차원 벡터공간을 이룬다고 진술하고 그 앞 문단을 증명으로 삼는다. 출처는 해들이 놓인 바깥 벡터공간을 따로 정하지 않는다. 이 항목은 곡선 전체의 벡터공간 (1)을 먼저 세우고, 한 시각의 값으로 보내는 사상이 동형사상이라는 것 (3)으로 차원을 얻는다. 일차독립의 판정 (4)는 출처가 Lemma 3.11 바로 앞 문장(p.83)에서 한 t 에서 det U(t) ≠ 0 을 확인하면 된다고 적는 것을 일반 길이의 열로 진술한 것이고, 이 항목은 리우빌 공식 대신 동형사상으로 보인다."
  - ref: lebl-diffyqs
    loc: "3.3절 Linear systems of ODEs, Theorem 3.3.1 둘째 문장과 벡터값 함수의 일차독립 (p.137), Example 3.3.1 (p.137), 연습문제 3.3.3–3.3.5, 3.3.104 (p.139)"
    checked: original
    note: "출처 Theorem 3.3.1(p.137)의 둘째 문장은 n 개의 일차독립인 해가 있으면 모든 해가 그 일차결합이라는 것이고, 증명이 없다. 이 항목의 (4)의 (iii)과 (3)의 차원이 그 내용을 준다. 출처는 벡터값 함수의 일차독립을 모든 t 에서 성립하는 일차결합이 자명한 것뿐인 것으로 정하는데, 이 항목의 (1)의 벡터공간에서의 일차독립과 같은 뜻이다. 예시 '아래 행에만 시각이 든 방정식의 해 공간'의 일차종속인 세 해는 출처 Example 3.3.1(p.137)이 세 벡터값 함수의 일차종속과 일차독립을 t = 0 을 넣어 가리는 것과 같은 발상이다. 예시의 방정식 x₁′ = 0, x₂′ = 2tx₁ 은 한 성분을 먼저 풀고 다른 성분을 적분하는 삼각 꼴이고, 출처 연습문제 3.3.104(p.139)의 x₁′ = 2tx₂, x₂′ = 2tx₂ 와 같은 발상이다. 출처 연습문제 3.3.3(p.139)의 힌트 'Just plug in t = 0' 은 (4)의 (b)를 쓰는 것과 같은 발상이다. 반례 '모든 시각에서 일차종속인 값을 갖는 일차독립인 두 곡선'은 출처 연습문제 3.3.5(p.139)의 두 곡선 (t, t²), (t³, t⁴) 와 같은 발상이다(그 곡선들도 모든 t 에서 값이 일차종속이다)."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(반례 끝 문장의 두 방향, 예시 행렬 재계산). 자기 검토에서 거짓 문장 1건, 경계 경우에서 거짓이던 직관 2건, 되풀이하던 예 1건, 메모 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$n$은 자연수이고 $I$는 [[interval|구간]]이다. 벡터공간, 부분공간, 선형사상, 동형사상, 일차결합과 생성, 일차독립, 기저, 차원은 [[vector-space]], [[subspace]], [[linear-map]], [[isomorphism]], [[linear-combination-and-span]], [[linear-independence]], [[basis]], [[dimension]]의 것이고, $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 벡터공간이다. 곡선은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 선형 연립 방정식과 그 해는 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 것이다.

**곡선의 공간.** 곡선 $I \to \mathbb{R}^n$ 전체의 집합을 이 항목에서 $\mathcal{V}_I$로 쓴다. $\varphi$, $\psi \in \mathcal{V}_I$와 실수 $c$에 대하여 $\varphi + \psi$와 $c\varphi$는 $t$에서의 값이 각각 $\varphi(t) + \psi(t)$와 $c\varphi(t)$인 곡선이다.

**해 공간.** $A : I \to M_{n \times n}$이 연속인 행렬값 함수일 때, $I$ 위에서 동차 선형 연립 방정식 $x' = A(t)x$의 해 전체의 집합을 이 항목에서 $S_A$로 쓰고 $x' = A(t)x$의 **해 공간**(solution space)이라 한다. $t \in I$일 때 $\varphi \in S_A$를 $\varphi(t)$로 보내는 함수 $S_A \to \mathbb{R}^n$을 $\operatorname{ev}_t$로 쓴다.

다음이 성립한다. 아래에서 $A : I \to M_{n \times n}$은 연속인 행렬값 함수이다.

1. (곡선의 벡터공간) $\mathcal{V}_I$는 위의 덧셈과 스칼라배로 벡터공간이다. 영벡터는 값이 모두 $0_{\mathbb{R}^n}$인 곡선이고, $\varphi$의 덧셈 역원은 $t$에서의 값이 $-\varphi(t)$인 곡선이다. 길이 $k \ge 0$인 $\mathcal{V}_I$의 열 $\varphi_1, \dots, \varphi_k$와 실수의 열 $c_1, \dots, c_k$에 대하여, 일차결합 $c_1\varphi_1 + \cdots + c_k\varphi_k$의 $t$에서의 값은 $c_1\varphi_1(t) + \cdots + c_k\varphi_k(t)$이다.
2. (해 공간은 부분공간) $S_A$는 $\mathcal{V}_I$의 부분공간이다. 따라서 $S_A$는 $\mathcal{V}_I$의 연산을 제한한 것으로 벡터공간이다.
3. (한 시각의 값) $t \in I$이면 $\operatorname{ev}_t : S_A \to \mathbb{R}^n$은 동형사상이고, 그 역사상은 $x_0 \in \mathbb{R}^n$을 $I$ 위의 초깃값 문제 $x' = A(t)x$, $x(t) = x_0$의 해로 보낸다. 따라서 $S_A$는 유한차원이고 $\dim S_A = n$이다.
4. (일차독립과 생성의 판정) $\varphi_1, \dots, \varphi_k$가 길이 $k \ge 0$인 $S_A$의 열이라 하자.
   - (i) 다음 세 조건은 서로 같다. (a) $\varphi_1, \dots, \varphi_k$는 $S_A$에서 일차독립이다. (b) 어떤 $t \in I$에서 $\varphi_1(t), \dots, \varphi_k(t)$는 $\mathbb{R}^n$에서 일차독립이다. (c) 모든 $t \in I$에서 $\varphi_1(t), \dots, \varphi_k(t)$는 일차독립이다.
   - (ii) $\varphi_1, \dots, \varphi_k$가 $S_A$를 생성하는 것은 정확히 어떤 $t \in I$에서 $\varphi_1(t), \dots, \varphi_k(t)$가 $\mathbb{R}^n$을 생성할 때이고, 그때 모든 $t \in I$에서 그렇다.
   - (iii) $k = n$이면, $\varphi_1, \dots, \varphi_n$이 $S_A$의 기저인 것은 정확히 이 열이 일차독립일 때이고, 또 정확히 어떤 $t \in I$에서(그리고 그때 모든 $t \in I$에서) $\varphi_1(t), \dots, \varphi_n(t)$가 $\mathbb{R}^n$의 기저일 때이다.
5. (비동차 방정식의 해 전체) $g : I \to \mathbb{R}^n$이 연속인 곡선이고 $\varphi_p$가 $I$ 위에서 $x' = A(t)x + g(t)$의 해라 하자. 곡선 $\varphi \in \mathcal{V}_I$가 $I$ 위에서 $x' = A(t)x + g(t)$의 해인 것은 정확히 $\varphi = \varphi_p + \psi$인 $\psi \in S_A$가 있을 때이고, 그런 $\psi$는 하나뿐이다.
:::

:::english
$n$ is a natural number and $I$ is an interval. Vector spaces, subspaces, linear maps, isomorphisms, linear combinations and spans, linear independence, bases and dimension are those of their entries, and $\mathbb{R}^n$ is the vector space of the entry on spaces of real-valued functions. Curves are those of the entry on derivatives of curves. Linear systems and their solutions are those of the entry on existence and uniqueness for linear systems.

**The space of curves.** In this entry $\mathcal{V}_I$ denotes the set of all curves $I \to \mathbb{R}^n$. For $\varphi$, $\psi \in \mathcal{V}_I$ and a real number $c$, $\varphi + \psi$ and $c\varphi$ are the curves whose values at $t$ are $\varphi(t) + \psi(t)$ and $c\varphi(t)$.

**The solution space.** When $A : I \to M_{n \times n}$ is a continuous matrix-valued function, this entry writes $S_A$ for the set of all solutions on $I$ of the homogeneous linear system $x' = A(t)x$ and calls it the **solution space** of $x' = A(t)x$. For $t \in I$, $\operatorname{ev}_t$ denotes the function $S_A \to \mathbb{R}^n$ sending $\varphi \in S_A$ to $\varphi(t)$.

The following hold. Below, $A : I \to M_{n \times n}$ is a continuous matrix-valued function.

1. (The vector space of curves) $\mathcal{V}_I$ is a vector space under the addition and scalar multiplication above. Its zero vector is the curve all of whose values are $0_{\mathbb{R}^n}$, and the additive inverse of $\varphi$ is the curve whose value at $t$ is $-\varphi(t)$. For a sequence $\varphi_1, \dots, \varphi_k$ of length $k \ge 0$ in $\mathcal{V}_I$ and real numbers $c_1, \dots, c_k$, the value of the linear combination $c_1\varphi_1 + \cdots + c_k\varphi_k$ at $t$ is $c_1\varphi_1(t) + \cdots + c_k\varphi_k(t)$.
2. (The solution space is a subspace) $S_A$ is a subspace of $\mathcal{V}_I$. Hence $S_A$ is a vector space under the restricted operations of $\mathcal{V}_I$.
3. (Values at one time) If $t \in I$, then $\operatorname{ev}_t : S_A \to \mathbb{R}^n$ is an isomorphism, and its inverse sends $x_0 \in \mathbb{R}^n$ to the solution on $I$ of the initial value problem $x' = A(t)x$, $x(t) = x_0$. Hence $S_A$ is finite-dimensional and $\dim S_A = n$.
4. (Tests for independence and spanning) Let $\varphi_1, \dots, \varphi_k$ be a sequence of length $k \ge 0$ in $S_A$.
   - (i) The following three conditions are equivalent. (a) $\varphi_1, \dots, \varphi_k$ are linearly independent in $S_A$. (b) For some $t \in I$, $\varphi_1(t), \dots, \varphi_k(t)$ are linearly independent in $\mathbb{R}^n$. (c) For every $t \in I$, $\varphi_1(t), \dots, \varphi_k(t)$ are linearly independent.
   - (ii) $\varphi_1, \dots, \varphi_k$ span $S_A$ exactly when for some $t \in I$ the values $\varphi_1(t), \dots, \varphi_k(t)$ span $\mathbb{R}^n$, and then this holds for every $t \in I$.
   - (iii) If $k = n$, then $\varphi_1, \dots, \varphi_n$ is a basis of $S_A$ exactly when the sequence is linearly independent, and also exactly when for some $t \in I$ (and then for every $t \in I$) $\varphi_1(t), \dots, \varphi_n(t)$ is a basis of $\mathbb{R}^n$.
5. (All solutions of an inhomogeneous equation) Let $g : I \to \mathbb{R}^n$ be a continuous curve and $\varphi_p$ a solution of $x' = A(t)x + g(t)$ on $I$. A curve $\varphi \in \mathcal{V}_I$ is a solution of $x' = A(t)x + g(t)$ on $I$ exactly when there is $\psi \in S_A$ with $\varphi = \varphi_p + \psi$, and such a $\psi$ is unique.
:::

## 직관

해 하나는 시각마다 $\mathbb{R}^n$의 점 하나를 정하는 곡선이라 정보가 무한히 많아 보입니다. 그러나 [[linear-system-existence-and-uniqueness|존재와 유일성]]에 의해 해는 한 시각의 값 하나로 완전히 정해집니다. 그래서 해 공간은 "출발점 전체", 곧 $\mathbb{R}^n$과 똑같은 모양이고 차원이 $n$입니다. 동형사상 $\operatorname{ev}_t$는 해를 그 시각의 사진 한 장으로 바꾸는 일이고, 어느 시각에 사진을 찍어도 잃는 정보가 없습니다.

그래서 해들이 일차독립인지는 한 시각의 값만 보고 정할 수 있습니다. 해가 아닌 곡선에서는 그렇지 않을 수 있습니다. 아래 반례의 두 곡선은 모든 시각에서 값이 한 직선 위에 놓이지만, 곡선으로서는 일차독립입니다. 이것은 두 곡선이 계수가 연속인 같은 선형 연립 방정식의 해일 수 없다는 뜻이기도 합니다.

## 증명

:::idea
곡선의 연산은 시각마다의 $\mathbb{R}^n$의 연산이므로 벡터공간의 공리도 시각마다 확인된다. 중첩이 해 공간을 부분공간으로 만들고, 존재와 유일성이 $\operatorname{ev}_t$를 전단사로 만든다. 동형사상은 일차독립과 생성과 기저를 지키므로 (4)가 나온다.
:::

:::hint
$\operatorname{ev}_t(\varphi) = \operatorname{ev}_t(\psi)$이면 $\varphi$와 $\psi$는 $t$에서 같은 값을 갖는 $I$ 위의 두 해입니다.
:::

:::proof
"존재 (n)"은 [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 번호이고, "동형기저 (n)"은 [[isomorphism-and-bases|동형사상과 기저]]의 번호이다. 곡선의 같음은 모든 시각에서 값이 같은 것으로 확인한다([[function|함수]]의 같음).

**(1).** 각 $(\varphi, \psi) \in \mathcal{V}_I \times \mathcal{V}_I$에 곡선 $\varphi + \psi$가, 각 $(c, \varphi) \in \mathbb{R} \times \mathcal{V}_I$에 곡선 $c\varphi$가 하나씩 정해지므로 [[real-function-space|실숫값 함수의 공간]]의 (G)에 의해 이 두 연산은 함수이다. [[vector-space|벡터공간]]의 (V1), (V2), (V5)–(V8)의 양변은 곡선이고, $t$에서의 두 값은 $\mathbb{R}^n$에서의 같은 공리의 양변이므로 같다. 값이 모두 $0_{\mathbb{R}^n}$인 곡선 $o$에 대하여 $\varphi + o$의 $t$에서의 값은 $\varphi(t) + 0_{\mathbb{R}^n} = \varphi(t)$이므로 (V3)이 성립하고 $o$는 영벡터이다. (V4): $z$가 $\mathcal{V}_I$의 영벡터이고 $\varphi \in \mathcal{V}_I$이면, $t$에서의 값이 $z(t) + (-\varphi(t))$인 곡선 $w$에 대하여 $\varphi(t) + w(t) = z(t)$이다([[vector-space-basic-properties|벡터공간의 기본 성질]]의 덧셈 역원과 (V1), (V2)). 따라서 $\mathcal{V}_I$는 벡터공간이다. 영벡터가 $o$라는 것은 기본 성질의 영벡터의 유일성이고, $t$에서의 값이 $-\varphi(t)$인 곡선 $\eta$는 $\varphi + \eta = o$이므로 기본 성질에 의해 $\varphi$의 덧셈 역원이다.

끝 문장은 $k$에 대한 [[finite-sum-of-vectors|벡터의 유한 합]]의 재귀에서 나온다. $k = 0$이면 일차결합은 $o$이고 그 값은 $0_{\mathbb{R}^n}$, 곧 빈 합이다. $k$에서 성립하면 길이 $k + 1$인 열의 일차결합은 처음 $k$개의 일차결합에 $c_{k+1}\varphi_{k+1}$을 더한 것이고, 덧셈과 스칼라배의 정의에 의해 그 $t$에서의 값은 $\bigl(c_1\varphi_1(t) + \cdots + c_k\varphi_k(t)\bigr) + c_{k+1}\varphi_{k+1}(t)$, 곧 $c_1\varphi_1(t) + \cdots + c_{k+1}\varphi_{k+1}(t)$이다.

**(2).** [[subspace|부분공간]]의 (S1)–(S3)을 확인한다. 존재 (3)을 $I' = I$에 쓰면 $o \in S_A$이고, $\varphi$, $\psi \in S_A$와 실수 $c$에서 $\varphi + \psi \in S_A$, $c\varphi \in S_A$이다. 뒤 문장은 부분공간의 (P1)이다.

**(3).** *선형.* $\varphi$, $\psi \in S_A$와 실수 $c$에 대하여 (2)와 연산의 정의에 의해 $\operatorname{ev}_t(\varphi + \psi) = \varphi(t) + \psi(t)$, $\operatorname{ev}_t(c\varphi) = c\varphi(t)$이므로 $\operatorname{ev}_t$는 [[linear-map|선형사상]]이다.

*단사.* $\operatorname{ev}_t(\varphi) = \operatorname{ev}_t(\psi)$이면 $\varphi$와 $\psi$는 $I$ 위의 해이고 $t$에서 같은 값을 가지므로 존재 (2)의 (ii)의 끝 문장에 의해 $\varphi = \psi$이다.

*전사와 역사상.* $x_0 \in \mathbb{R}^n$이면 존재 (2)의 (i)에 의해 $I$ 위에서 초깃값 문제 $x' = A(t)x$, $x(t) = x_0$의 해 $\Phi$가 있고, $\Phi \in S_A$이며 $\operatorname{ev}_t(\Phi) = x_0$이다. 따라서 $\operatorname{ev}_t$는 전단사이고 [[isomorphism|동형사상]]이며, 역사상은 $x_0$을 이 $\Phi$로 보낸다. 동형사상의 (2)에 의해 역사상 $\operatorname{ev}_t^{-1} : \mathbb{R}^n \to S_A$도 동형사상이다.

*차원.* [[interval]]의 정의에 의해 $I$에 원소 $t$가 있다. [[dimension|차원]]의 (4)에 의해 $\mathbb{R}^n$은 유한차원이고 $\dim \mathbb{R}^n = n$이며, $\operatorname{ev}_t^{-1}$에 의해 $\mathbb{R}^n \cong S_A$이므로 [[isomorphic-iff-equal-dimension|동형과 차원]]의 (1)에 의해 $S_A$는 유한차원이고 $\dim S_A = n$이다.

**(4).** $t \in I$이면 [[linear-map|선형사상]]의 머리말에 의해 열 $\operatorname{ev}_t\varphi_1, \dots, \operatorname{ev}_t\varphi_k$는 $\varphi_1(t), \dots, \varphi_k(t)$이고, (3)에 의해 $\operatorname{ev}_t^{-1}$이 이 열을 보내는 열은 $\varphi_1, \dots, \varphi_k$이다.

(i) (a)이면 (c): $t \in I$이면 $\operatorname{ev}_t$는 단사인 선형사상이므로 동형기저 (1)에 의해 $\varphi_1(t), \dots, \varphi_k(t)$는 일차독립이다. (c)이면 (b): $I$에 원소가 있다. (b)이면 (a): 그 $t$에서 $\operatorname{ev}_t^{-1}$은 단사인 선형사상이므로 동형기저 (1)에 의해 $\varphi_1, \dots, \varphi_k$는 일차독립이다.

(ii) 열이 $S_A$를 생성하면, 모든 $t$에서 $\operatorname{ev}_t$가 전사이므로 동형기저 (2)에 의해 값들은 $\mathbb{R}^n$을 생성한다. 어떤 $t$에서 값들이 $\mathbb{R}^n$을 생성하면, $\operatorname{ev}_t^{-1}$이 전사이므로 동형기저 (2)에 의해 열은 $S_A$를 생성한다. 그러면 앞 문장에 의해 모든 $t$에서 값들이 생성한다.

(iii) (3)에 의해 $\dim S_A = n$이다. 기저는 일차독립이고([[basis-iff-independent-and-spanning|기저의 판정]]), 길이 $n$인 일차독립인 열은 [[independent-and-spanning-bounds|일차독립과 생성의 길이]]의 (3)에 의해 기저이므로, 첫째 동치가 성립한다. 같은 두 항목을 $\dim \mathbb{R}^n = n$인 $\mathbb{R}^n$에 쓰면 길이 $n$인 $\mathbb{R}^n$의 열이 기저인 것은 정확히 일차독립일 때이므로, 둘째 동치는 (i)에서 나온다.

**(5).** 존재 (4)를 $I' = I$에 쓰면, $\varphi$가 해인 것은 정확히 $\varphi - \varphi_p \in S_A$일 때이다. $\varphi - \varphi_p = \psi \in S_A$이면 $\varphi = \varphi_p + \psi$이고, 거꾸로 $\varphi = \varphi_p + \psi$이면 $\varphi - \varphi_p = \psi$이다(벡터공간 $\mathcal{V}_I$의 기본 성질). $\varphi = \varphi_p + \psi = \varphi_p + \psi'$이면 양변에서 $\varphi_p$를 빼서 $\psi = \psi'$이다. $\blacksquare$
:::

## 예시와 반례

:::example[아래 행에만 시각이 든 방정식의 해 공간]
$I = \mathbb{R}$, $n = 2$이고
$$
A(t) = \begin{pmatrix} 0 & 0 \\ 2t & 0 \end{pmatrix}
$$
이라 합시다. 방정식은 $x_1' = 0$, $x_2' = 2tx_1$입니다. $\varphi_1(t) = (1, t^2)$, $\varphi_2(t) = (0, 1)$은 해입니다. $\varphi_1$은 $\varphi_1'(t) = (0, 2t)$이고 $A(t)\varphi_1(t) = (0, 2t \cdot 1)$이며, $\varphi_2$는 $\varphi_2'(t) = (0, 0) = A(t)\varphi_2(t)$이기 때문입니다([[matrix-vector-product|행렬과 벡터의 곱]]의 (1)). $\varphi_1(0) = e_1$, $\varphi_2(0) = e_2$는 $\mathbb{R}^2$의 기저이므로 (4)의 (iii)에 의해 $\varphi_1$, $\varphi_2$는 $S_A$의 기저이고, 모든 해는 $p\varphi_1 + q\varphi_2$, 곧 $t$에서의 값이 $(p, pt^2 + q)$인 곡선입니다. (4)의 (i)대로 $t = 1$에서도 $(1, 1)$, $(0, 1)$은 일차독립입니다.

세 해 $\varphi_1$, $\varphi_2$, $\varphi_3$($\varphi_3(t) = (2, 2t^2 + 3)$)은 $\varphi_3 = 2\varphi_1 + 3\varphi_2$이므로 일차종속입니다. $\dim S_A = 2$이므로 [[independent-and-spanning-bounds|일차독립과 생성의 길이]]의 (1)에 의해 해 셋은 언제나 일차종속입니다.
:::

:::counterexample[모든 시각에서 일차종속인 값을 갖는 일차독립인 두 곡선]
$I$를 아무 구간이라 하고 $\varphi_1(t) = (1, t)$, $\varphi_2(t) = (t, t^2)$인 곡선 $I \to \mathbb{R}^2$를 생각합시다. 모든 $t$에서 $\varphi_2(t) = t\varphi_1(t)$이므로 $\varphi_1(t)$, $\varphi_2(t)$는 일차종속입니다. 그러나 $\mathcal{V}_I$에서는 일차독립입니다. $c_1\varphi_1 + c_2\varphi_2$가 영벡터이면 모든 $t \in I$에서 첫 성분 $c_1 + c_2t$가 $0$인데, $I$의 서로 다른 두 원소 $t_1$, $t_2$에서 빼면 $c_2(t_1 - t_2) = 0$이므로 $c_2 = 0$이고 $c_1 = 0$입니다.

그래서 (4)의 (i)에 의해, $I$ 위의 연속인 행렬값 함수 $A$를 어떻게 잡아도 $\varphi_1$, $\varphi_2$가 둘 다 $x' = A(t)x$의 해일 수는 없습니다. 어떤 시각의 값이 일차독립이면 곡선도 일차독립이라는 방향은 아무 곡선에서나 맞지만, 곡선이 일차독립이면 모든 시각의 값도 일차독립이라는 방향은 해에서만 (4)로 얻습니다.
:::

## 확인 질문

:::check[$n = 3$일 때 $x' = A(t)x$의 $I$ 위의 해 네 개가 $S_A$에서 일차독립일 수 있는가?]
없습니다. (3)에 의해 $\dim S_A = 3$이고, [[independent-and-spanning-bounds|일차독립과 생성의 길이]]의 (1)에 의해 일차독립인 열의 길이는 $3$ 이하입니다.
:::

:::check[예시 '아래 행에만 시각이 든 방정식의 해 공간'의 방정식에서 $t$에서의 값이 $(1, t^2)$, $(3, 3t^2 + 1)$인 두 해는 $S_A$의 기저인가?]
기저입니다. 둘째 곡선은 $3\varphi_1 + \varphi_2$이므로 (2)에 의해 해이고, $t = 0$에서의 값 $(1, 0)$, $(3, 1)$은 $\alpha(1, 0) + \beta(3, 1) = (0, 0)$에서 $\beta = 0$, $\alpha = 0$이 나오므로 일차독립입니다. 길이가 $2 = n$이므로 (4)의 (iii)에 의해 기저입니다.
:::
