---
title: 연속 경로의 매개변수 바꾸기
title_en: Reparametrization of Paths
aliases: [매개변수 바꾸기, 연속 경로의 재매개화, 경로의 매개변수 바꾸기, reparametrization of paths, reparametrisation of paths, reparametrized path]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 연속 경로 γ 와 [0, 1] 에서 [0, 1] 로의 연속함수 φ 의 합성 γ∘φ 는 같은 길을 다른 빠르기로 지나는 연속 경로이다. φ 와 ψ 의 0 과 1 에서의 값이 같으면 γ∘φ 와 γ∘ψ 는 경로 호모토픽이고, 특히 φ(0) = 0, φ(1) = 1 이면 γ∘φ 는 γ 와 경로 호모토픽이며, φ(0) = φ(1) = a 이면 γ∘φ 는 γ(a) 의 상수 연속 경로와 경로 호모토픽이라는 정리.
requires: [set, function, function-composition, real-number-arithmetic, order-properties-of-reals, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, metric-subspace-topology, continuity-agrees-with-analysis, product-topology, continuous-path, homotopy-of-maps, straight-line-homotopy, path-homotopy, homotopy-is-an-equivalence-relation]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 Homotopy 소절, Theorem concatenation-homotopy 의 증명 첫 문단 (content/homotopy.tex:100–104)"
    checked: original
    note: "(3)은 출처가 Theorem concatenation-homotopy 의 증명 첫머리(homotopy.tex:100–104)에서 보이는 것과 같다. 출처는 φ : [0, 1] → [0, 1] 이 연속이고 φ(0) = 0, φ(1) = 1 이면 γ 의 경로류가 매개변수에 따르지 않는다고 하고, F(s, t) = γ(tφ(s) + (1 − t)s) 가 γ 에서 γ∘φ 로의 경로 호모토피라고 적는다. 이 항목의 (3)의 함수는 같은 식에서 t 를 1 − t 로 바꾼 것으로 γ∘φ 에서 γ 로 가고, (2)는 두 매개변수 φ, ψ 의 0 과 1 에서의 값이 같기만 하면 되는 꼴, (4)는 φ(0) = φ(1) 인 꼴이다. 출처는 F 가 연속이라고만 적고, 이 항목은 F 를 [0, 1] 안의 직선 경로 호모토피에 γ 를 합성한 것으로 보아 연속을 얻는다."
  - ref: beck-first-course-complex-analysis
    loc: "4장 연습문제 ex_homotopyReparametrization, source/exercises-chap4.ptx:596–611; Cauchy's Theorem 절의 G-homotopic 의 정의, source/sec_cauchythm.ptx:10–32"
    checked: original
    note: "출처의 연습문제 ex_homotopyReparametrization 은 영역 G 안의 닫힌 경로 γ 와 [0, 1] 에서 [0, 1] 위로 가는 연속인 증가함수 τ 에 대하여 γ 가 γ∘τ 와 G-homotopic 임을 보이라고 하고, 힌트로 τ_s(t) = sτ(t) + (1 − s)t 를 준다. 힌트의 식은 (3)의 함수의 안쪽 식과 같은 꼴이다. 출처의 G-homotopic(sec_cauchythm.ptx:10–32)은 닫힌 경로 사이의 관계로, 연속 h : [0, 1]² → G 가 h(t, 0) = γ₀(t), h(t, 1) = γ₁(t), h(0, s) = h(1, s) 를 만족하면 되고 끝점을 붙잡지 않는다. 이 항목의 경로 호모토피와 다른 관계이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "1절의 경로의 곱의 규칙과 그림 뒤의 설명, cc.tex:269–286, p. 2"
    checked: original
    note: "출처는 경로의 곱의 규칙을 그림으로 보인 뒤, 상수 경로를 붙인 것은 '경로 u 위에서 느려지고 x₁ 에 멈춰 있는 시간을 줄이는' 호모토피로, 결합 법칙은 'u 위에서 느려지고 v 위에서 빠르기를 유지하고 w 위에서 빨라지는' 호모토피로 얻는다고 말로 적는다. 이 항목은 이 '빠르기를 바꾸는 호모토피'를 매개변수 φ 로 적은 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
연속 경로, 상수 연속 경로는 [[continuous-path]]의 것이고, 경로 호모토피, 경로 호모토픽, 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 직선 호모토피는 [[straight-line-homotopy]]의 것이다. 닫힌구간 $[0, 1]$([[interval]])에는 보통 위상의 $\mathbb{R}$의 부분공간 위상을, $[0, 1] \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다. 아래에서 $X$는 위상공간이고 $\gamma$는 $X$의 연속 경로이다.

**매개변수 바꾸기.** 연속함수 $\varphi : [0, 1] \to [0, 1]$에 대하여 합성 $\gamma \circ \varphi$를 $\gamma$의 **매개변수를 $\varphi$로 바꾼 것**(reparametrization)이라 한다. [[continuous-path]]의 (7)은 다른 닫힌구간 $[a, b]$ 위의 연속함수를 $[0, 1]$ 위로 옮기는 것으로 이것과 다르고, 강의 '벡터 미적분'의 "곡선의 다시 매기기"는 연속미분가능한 $h$로 만드는 $\mathbb{R}^n$의 곡선 $\gamma \circ h$로 이것과 다른 정의이다.

다음이 성립한다.

1. (연속 경로이다) $\varphi : [0, 1] \to [0, 1]$가 연속이면 $\varphi$는 $[0, 1]$의 연속 경로이고, $\gamma \circ \varphi$는 $\gamma(\varphi(0))$에서 $\gamma(\varphi(1))$로 가는 $X$의 연속 경로이다.
2. (끝값이 같은 두 매개변수) $\varphi, \psi : [0, 1] \to [0, 1]$가 연속이고 $\varphi(0) = \psi(0)$, $\varphi(1) = \psi(1)$이라 하자. 그러면 모든 $s$, $t \in [0, 1]$에서 $(1 - t)\varphi(s) + t\,\psi(s) \in [0, 1]$이고,
   $$
   \begin{aligned}
   F(s, t) &= \gamma\bigl((1 - t)\varphi(s) \\
   &\qquad + t\,\psi(s)\bigr)
   \end{aligned}
   $$
   로 정한 함수 $F : [0, 1] \times [0, 1] \to X$는 $\gamma \circ \varphi$에서 $\gamma \circ \psi$로의 경로 호모토피이다. 따라서 $\gamma \circ \varphi$는 $\gamma \circ \psi$와 경로 호모토픽이고 $[\gamma \circ \varphi] = [\gamma \circ \psi]$이다.
3. (원래의 연속 경로와) $\varphi : [0, 1] \to [0, 1]$가 연속이고 $\varphi(0) = 0$, $\varphi(1) = 1$이면, $F(s, t) = \gamma\bigl((1 - t)\varphi(s) + ts\bigr)$로 정한 함수는 $\gamma \circ \varphi$에서 $\gamma$로의 경로 호모토피이다. 따라서 $\gamma \circ \varphi$는 $\gamma$와 경로 호모토픽이고 $[\gamma \circ \varphi] = [\gamma]$이다.
4. (제자리로 돌아오는 매개변수) $a \in [0, 1]$이고 $\varphi : [0, 1] \to [0, 1]$가 연속이며 $\varphi(0) = \varphi(1) = a$이면, $F(s, t) = \gamma\bigl((1 - t)\varphi(s) + ta\bigr)$로 정한 함수는 $\gamma \circ \varphi$에서 $\gamma(a)$의 상수 연속 경로로의 경로 호모토피이다. 따라서 $\gamma \circ \varphi$는 $\gamma(a)$의 상수 연속 경로와 경로 호모토픽이다.
:::

:::english
Paths (continuous paths) and constant paths are as in the entry on paths in a topological space, path homotopies, "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies, and straight-line homotopies as in the entry on straight-line homotopies. The closed interval $[0, 1]$ carries the subspace topology of the usual topology of $\mathbb{R}$, and $[0, 1] \times [0, 1]$ carries the product topology. Below, $X$ is a topological space and $\gamma$ is a path in $X$.

**Reparametrization.** For a continuous function $\varphi : [0, 1] \to [0, 1]$, the composite $\gamma \circ \varphi$ is called the **reparametrization of $\gamma$ by $\varphi$**. Item (7) of the entry on paths, which moves a continuous function on another closed interval $[a, b]$ onto $[0, 1]$, is a different construction, and the reparametrization of a curve in vector calculus, the curve $\gamma \circ h$ in $\mathbb{R}^n$ made with a continuously differentiable $h$, is a different definition.

The following hold.

1. (It is a path) If $\varphi : [0, 1] \to [0, 1]$ is continuous, then $\varphi$ is a path in $[0, 1]$, and $\gamma \circ \varphi$ is a path in $X$ from $\gamma(\varphi(0))$ to $\gamma(\varphi(1))$.
2. (Two parameters with the same end values) Let $\varphi, \psi : [0, 1] \to [0, 1]$ be continuous with $\varphi(0) = \psi(0)$ and $\varphi(1) = \psi(1)$. Then $(1 - t)\varphi(s) + t\,\psi(s) \in [0, 1]$ for all $s$, $t \in [0, 1]$, and the function $F : [0, 1] \times [0, 1] \to X$ given by
   $$
   \begin{aligned}
   F(s, t) &= \gamma\bigl((1 - t)\varphi(s) \\
   &\qquad + t\,\psi(s)\bigr)
   \end{aligned}
   $$
   is a path homotopy from $\gamma \circ \varphi$ to $\gamma \circ \psi$. Hence $\gamma \circ \varphi$ is path homotopic to $\gamma \circ \psi$ and $[\gamma \circ \varphi] = [\gamma \circ \psi]$.
3. (With the original path) If $\varphi : [0, 1] \to [0, 1]$ is continuous with $\varphi(0) = 0$ and $\varphi(1) = 1$, then the function given by $F(s, t) = \gamma\bigl((1 - t)\varphi(s) + ts\bigr)$ is a path homotopy from $\gamma \circ \varphi$ to $\gamma$. Hence $\gamma \circ \varphi$ is path homotopic to $\gamma$ and $[\gamma \circ \varphi] = [\gamma]$.
4. (A parameter that returns to where it started) If $a \in [0, 1]$ and $\varphi : [0, 1] \to [0, 1]$ is continuous with $\varphi(0) = \varphi(1) = a$, then the function given by $F(s, t) = \gamma\bigl((1 - t)\varphi(s) + ta\bigr)$ is a path homotopy from $\gamma \circ \varphi$ to the constant path at $\gamma(a)$. Hence $\gamma \circ \varphi$ is path homotopic to the constant path at $\gamma(a)$.
:::

## 직관

$\gamma$를 시각 $0$에서 $1$까지 걷는 산책으로 보면, $\gamma \circ \varphi$는 시각 $s$에 원래 산책의 시각 $\varphi(s)$의 자리에 있는 산책입니다. 같은 길 위를 걷되 어디서는 서두르고 어디서는 멈추고, $\varphi$가 줄어드는 곳에서는 온 길을 되돌아가기도 합니다.

이 정리의 요점은 호모토피를 $X$ 안이 아니라 시각의 구간 $[0, 1]$ 안에서 만든다는 것입니다. $\varphi$와 $\psi$는 $[0, 1]$의 연속 경로이고, $[0, 1]$은 두 점 사이의 선분을 늘 품으므로 $\varphi$를 $\psi$로 곧게 옮기는 직선 경로 호모토피가 $[0, 1]$ 안에 있습니다. 그것을 $\gamma$로 보내면 $X$에서의 경로 호모토피가 됩니다. 그래서 $X$에 구멍이 있어도 상관없습니다. 움직이는 것은 시각뿐이고, 각 장면은 늘 $\gamma$의 길 위에 있습니다. 두 끝이 붙잡히는 까닭은 $\varphi$와 $\psi$의 $0$과 $1$에서의 값이 같아, 직선 호모토피가 그 두 시각을 움직이지 않기 때문입니다.

$\gamma$가 상수 연속 경로이면 매개변수를 어떻게 바꾸어도 $\gamma \circ \varphi = \gamma$이고, 정리는 아무것도 바꾸지 않습니다. 반대로 $\varphi(0) = 0$, $\varphi(1) = 1$이라는 조건을 빼면 끝점이 바뀔 수 있어서 경로 호모토픽이 아닐 수 있습니다(아래 반례).

## 증명

:::proof
아래에서 "경로 호모토피 (2)"처럼 쓴 것은 [[path-homotopy]]의 번호이고, 두 함수가 같다는 것은 [[function]]의 "함수의 같음"에 따라 값으로 보인다.

**(1).** 연속함수 $\varphi : [0, 1] \to [0, 1]$는 [[continuous-path]]의 정의 그대로 $[0, 1]$의 연속 경로이다. $\gamma : [0, 1] \to X$는 연속이므로, [[continuous-path]]의 (4)를 $X$ 자리에 $[0, 1]$을, $Y$ 자리에 $X$를, $f$ 자리에 $\gamma$를 두고 $\varphi$에 쓰면 $\gamma \circ \varphi$는 $\gamma(\varphi(0))$에서 $\gamma(\varphi(1))$로 가는 $X$의 연속 경로이다.

**(2).** $a = \varphi(0) = \psi(0)$, $b = \varphi(1) = \psi(1)$로 두면 (1)에 의해 $\varphi$와 $\psi$는 $a$에서 $b$로 가는 $[0, 1]$의 연속 경로이다. $[0, 1]$은 구간이므로 경로 호모토피 (2)를 $S = [0, 1]$로 쓸 수 있다. 곧 [[straight-line-homotopy|직선 호모토피]]의 (2)에 의해 모든 $s$, $t \in [0, 1]$에서 $(1 - t)\varphi(s) + t\,\psi(s) \in [0, 1]$이고, 이 값을 $(s, t)$에서의 값으로 갖는 직선 호모토피 $G : [0, 1] \times [0, 1] \to [0, 1]$는 $[0, 1]$에서 $\varphi$에서 $\psi$로의 경로 호모토피이다. 경로 호모토피 (3)을 $X$ 자리에 $[0, 1]$을, $Y$ 자리에 $X$를, $f$ 자리에 연속함수 $\gamma$를 두고 쓰면 $\gamma \circ G$는 $\gamma \circ \varphi$에서 $\gamma \circ \psi$로의 경로 호모토피이다. 모든 $(s, t)$에서 $(\gamma \circ G)(s, t) = F(s, t)$이므로 $F = \gamma \circ G$이다. $\gamma \circ \varphi$와 $\gamma \circ \psi$는 둘 다 $\gamma(a)$에서 $\gamma(b)$로 가므로 $\gamma \circ \varphi$는 $\gamma \circ \psi$와 경로 호모토픽이고, [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (5)의 (ii)에 의해 $[\gamma \circ \varphi] = [\gamma \circ \psi]$이다.

**(3).** $i : [0, 1] \to [0, 1]$을 항등함수라 하면 [[continuous-map]]의 (1)에 의해 $i$는 연속이고 $i(0) = 0 = \varphi(0)$, $i(1) = 1 = \varphi(1)$이다. (2)를 $\psi = i$로 쓰면 진술의 $F$는 $\gamma \circ \varphi$에서 $\gamma \circ i$로의 경로 호모토피이고, 모든 $s$에서 $(\gamma \circ i)(s) = \gamma(s)$이므로 $\gamma \circ i = \gamma$이다.

**(4).** $\psi$를 $a$의 상수 연속 경로 $[0, 1] \to [0, 1]$라 하면 [[continuous-path]]의 (1)에 의해 $\psi$는 연속이고 $\psi(0) = \psi(1) = a$이다. (2)를 이 $\psi$로 쓰면 진술의 $F$는 $\gamma \circ \varphi$에서 $\gamma \circ \psi$로의 경로 호모토피이고, $\gamma \circ \psi$는 모든 점에서 값이 $\gamma(a)$이므로 $\gamma(a)$의 상수 연속 경로이다.
:::

## 예시와 반례

:::example[제곱으로 바꾼 매개변수]
$\varphi(s) = s^2$이라 하자. [[continuous-function]]의 (4)에 의해 $[0, 1]$ 위의 항등함수는 연속함수이고, [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 그 곱인 $\varphi$도 연속함수이다. $0 \le s \le 1$이면 [[order-properties-of-reals]]에 의해 $0 \le s^2 \le s \le 1$이므로 $\varphi$의 값은 $[0, 1]$에 속하고, $[0, 1]$에 보통 거리의 부분공간 거리를 주면 그 거리위상이 $[0, 1]$의 부분공간 위상이므로([[metric-subspace-topology]]의 (2)) [[continuity-agrees-with-analysis]]의 (2)에 의해 $\varphi : [0, 1] \to [0, 1]$는 위상의 뜻으로 연속이다. $\varphi(0) = 0$, $\varphi(1) = 1$이므로 (3)에 의해 어느 공간 $X$의 어느 연속 경로 $\gamma$에서도 $s$에서의 값이 $\gamma(s^2)$인 연속 경로는 $\gamma$와 경로 호모토픽이다. 경로 호모토피는 $F(s, t) = \gamma\bigl((1 - t)s^2 + ts\bigr)$이다. 시각 $s = \tfrac{1}{2}$에 $\gamma \circ \varphi$는 $\gamma(\tfrac{1}{4})$에 있고 $\gamma$는 $\gamma(\tfrac{1}{2})$에 있다. 같은 길을 처음에는 느리게, 나중에는 빠르게 지난다.
:::

:::counterexample[끝점을 맞바꾸는 매개변수 바꾸기]
$r(s) = 1 - s$로 정한 $r : [0, 1] \to [0, 1]$는 [[continuous-path]]의 (2)에 의해 연속이고(항등함수를 거꾸로 가는 연속 경로이다), 모든 $s$에서 $(\gamma \circ r)(s) = \gamma(1 - s) = \gamma^-(s)$이므로 $\gamma \circ r = \gamma^-$이다. $\gamma$가 $x$에서 $y$로 가고 $x \ne y$이면 $\gamma^-$의 시작점 $y$는 $\gamma$의 시작점 $x$와 다르므로, 경로 호모토픽의 정의에 의해 $\gamma \circ r$은 $\gamma$와 경로 호모토픽이 아니다. 여기서 $r(0) = 1 \ne 0$이어서 (3)의 조건이 성립하지 않는다. 예컨대 $X = [0, 1]$이고 $\gamma$가 항등함수이면 $\gamma \circ r = r$은 $1$에서 $0$으로 가고 $\gamma$는 $0$에서 $1$로 간다.
:::

## 확인 질문

:::check[연속함수 $\varphi : [0, 1] \to [0, 1]$가 $\varphi(0) = 0$, $\varphi(1) = 1$을 만족하면, $\varphi$는 $[0, 1]$의 항등함수와 $[0, 1]$에서 경로 호모토픽인가?]
그렇다. (3)을 $X = [0, 1]$, $\gamma$ = 항등함수로 쓰면 $\gamma \circ \varphi = \varphi$이므로 $\varphi$는 항등함수와 경로 호모토픽이다. [[path-homotopy]]의 (2)의 (i)로도 같은 결론을 얻는다.
:::

:::check[$\varphi(s) = 4s(1 - s)$일 때 $\gamma \circ \varphi$는 어떤 연속 경로와 경로 호모토픽인가?]
$\gamma(0)$의 상수 연속 경로이다. $4s(1 - s) = 1 - (2s - 1)^2$이므로 $0 \le s \le 1$에서 $0 \le \varphi(s) \le 1$이고, $\varphi$는 제곱으로 바꾼 매개변수의 예와 같은 방식으로 연속이다. $\varphi(0) = \varphi(1) = 0$이므로 (4)를 $a = 0$으로 쓰면 된다. $\gamma \circ \varphi$는 $\gamma(0)$에서 출발해 $\gamma(1)$까지 갔다가($\varphi(\tfrac{1}{2}) = 1$) 같은 길로 돌아온다.
:::
