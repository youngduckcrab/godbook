---
title: 퍼텐셜
title_en: Potential of a Vector Field
aliases: [퍼텐셜, 벡터장의 퍼텐셜, 퍼텐셜 함수, potential, potential function, scalar potential]
kind: definition
field: real-analysis
msc: ["26B12"]
level: undergrad
summary: "열린집합 U ⊆ ℝⁿ 위의 벡터장 F 에 대하여, 연속미분가능하고 모든 점에서 ∂_j g = F_j 인 실숫값 함수 g 를 F 의 퍼텐셜이라 한다. 이것은 모든 편도함수가 있고 F_j 와 같다는 것, 또는 모든 점에서 미분가능하고 그 벡터가 F(x) 라는 것과 같다. 퍼텐셜에 상수를 더해도 퍼텐셜이고, 연결 열린집합에서 두 퍼텐셜의 차는 상수이며, 퍼텐셜은 합·상수배·제한을 따라간다."
requires: [real-number-arithmetic, real-function-space, standard-basis, open-ball, convex-set, continuity-of-maps-into-rn, subspace-and-continuity, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, zero-derivative-on-connected-open-set, vector-field-and-line-integral]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.3.1소절 Path independent integrals, Definition 9.3.2 (p.83), Proposition 9.3.3 (p.84); 9.3.2소절 Vector fields, Definition 9.3.8 뒤 문단 (p.88); 9.3.3소절 Exercises, Exercise 9.3.1, Exercise 9.3.2 (p.89)"
    checked: original
    note: "출처 Definition 9.3.8 뒤 문단은 벡터장 v 에 대하여 v = ∇f 인 f 를 v 의 potential 이라 부르고, 경로 적분이 경로에 무관한 벡터장을 conservative vector field 라 부르며 그 이름이 물리계의 에너지 보존에서 왔다고 적는다. 이 항목은 기호 ∇ 를 쓰지 않고 ∂_j g = F_j 로 정의하며, '보존 벡터장'이라는 이름은 두지 않는다. 출처 Definition 9.3.2 는 연속미분가능한 f : U → ℝ 에 대하여 일차 미분형식 df = (∂f/∂x₁) dx₁ + ⋯ + (∂f/∂x_n) dx_n 을 정한다. (1)의 (가)–(다)는 df 를 벡터장으로 읽은 것이 F 라는 조건의 세 꼴이다. 출처 Proposition 9.3.3 의 마지막 문장은 경로연결인 열린집합에서 df = ω 인 f 가 점 p 를 고정하면 f(x) = C + ∫_p^x ω 꼴이라고 적는다. (2)의 (ii)는 두 퍼텐셜의 차가 상수라는 것을 선적분 없이 이 사이트의 '연결 열린집합에서 도함수가 0 인 사상'의 (4)로 증명한다. 출처 Exercise 9.3.1 은 df = xe^{x²+y²} dx + ye^{x²+y²} dy 인 f 를 찾게 하고, Exercise 9.3.2 는 df = e^{xy} dx + ω₂ dy 인 연속미분가능한 f 가 있도록 ω₂ 를 찾게 한다. 예시 '위치 벡터장의 퍼텐셜'의 벡터장 x 는 Exercise 9.3.1 의 벡터장처럼 점 x 의 실수배이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 '선형성과 어림은 명제로 없다'를 Lebl II 9.2절에서 다시 찾고, 다시 매기기 정리를 끝값만 쓰는 치환으로 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
벡터장과 그 성분 $F_j$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. $\mathbb{R}^n$의 원소는 [[real-function-space|실숫값 함수의 공간]]의 것이고, 편도함수 $\partial_j g$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이며, 실숫값 함수의 미분가능과 그 벡터는 [[total-derivative|전미분]]의 (5)의 (ii)의 것이고, 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 것이다. 아래에서 $n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합이다.

**퍼텐셜.** $F$가 $U$ 위의 벡터장이라 하자. 함수 $g : U \to \mathbb{R}$가 연속미분가능하고, 모든 $x \in U$와 $j \in \{1, \dots, n\}$에서 $\partial_j g(x) = F_j(x)$이면 $g$를 $F$의 **퍼텐셜**(potential)이라 한다.

다음이 성립한다. 아래에서 $F$, $G$는 $U$ 위의 벡터장이다.

1. (세 꼴) 함수 $g : U \to \mathbb{R}$에 대하여 다음 셋은 서로 같다.
   - (가) $g$는 $F$의 퍼텐셜이다.
   - (나) 모든 $x \in U$와 $j \in \{1, \dots, n\}$에서 $\partial_j g(x)$가 있고 $\partial_j g(x) = F_j(x)$이다.
   - (다) $g$는 $U$의 모든 점에서 미분가능하고, 모든 $x \in U$에서 $g$의 $x$에서의 벡터는 $F(x)$이다.

   곧 퍼텐셜이 되는지 볼 때 연속미분가능을 따로 확인하지 않아도 된다.
2. (상수 차이)
   - (i) $g$가 $F$의 퍼텐셜이고 $c$가 실수이면, $x$에서의 값이 $g(x) + c$인 함수도 $F$의 퍼텐셜이다.
   - (ii) $U$가 연결 열린집합이고 $g$, $h$가 모두 $F$의 퍼텐셜이면, 모든 $x \in U$에서 $g(x) = h(x) + c$인 실수 $c$가 있다.
3. (합, 상수배, 제한) $g$가 $F$의 퍼텐셜이고 $h$가 $G$의 퍼텐셜이라 하자.
   - (i) 실수 $\alpha$, $\beta$에 대하여 $x$에서의 값이 $\alpha g(x) + \beta h(x)$인 함수는 $x$에서의 값이 $\alpha F(x) + \beta G(x)$인 벡터장의 퍼텐셜이다.
   - (ii) $V \subseteq U$가 열린집합이면 $g|_V$는 $V$ 위의 벡터장 $F|_V$의 퍼텐셜이다.
4. (연속미분가능한 함수가 정하는 벡터장) $g : U \to \mathbb{R}$가 연속미분가능하면, $x$에서의 값이 $(\partial_1 g(x), \dots, \partial_n g(x))$, 곧 $j$에서의 값이 $\partial_j g(x)$인 $\mathbb{R}^n$의 원소인 사상 $U \to \mathbb{R}^n$은 $U$ 위의 벡터장이고, $g$는 그 퍼텐셜이다. 이 원소는 $g$의 $x$에서의 벡터이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and $F$ a vector field on $U$. A function $g : U \to \mathbb{R}$ is a **potential** of $F$ if $g$ is continuously differentiable and $\partial_j g(x) = F_j(x)$ for all $x \in U$ and all $j$.

1. (Three forms) For $g : U \to \mathbb{R}$ the following are equivalent: (a) $g$ is a potential of $F$; (b) every $\partial_j g(x)$ exists and equals $F_j(x)$; (c) $g$ is differentiable at every point of $U$ and its vector at $x$ is $F(x)$.
2. (Constant differences) (i) If $g$ is a potential of $F$, so is $g + c$ for every real $c$. (ii) If $U$ is a connected open set and $g$, $h$ are potentials of $F$, then $g = h + c$ for some real $c$.
3. (Sums, multiples, restrictions) If $g$ is a potential of $F$ and $h$ of $G$, then $\alpha g + \beta h$ is a potential of $\alpha F + \beta G$, and $g|_V$ is a potential of $F|_V$ for every open $V \subseteq U$.
4. (The vector field of a continuously differentiable function) If $g : U \to \mathbb{R}$ is continuously differentiable, then the map whose value at $x$ is $(\partial_1 g(x), \dots, \partial_n g(x))$ is a vector field on $U$ and $g$ is a potential of it.
:::

## 직관

퍼텐셜은 벡터장을 "어느 함수의 편도함수들을 늘어놓은 것"으로 읽어 낸 것입니다. $g$의 $x$에서의 벡터는 ($0_{\mathbb{R}^n}$이 아니면) $g$가 가장 빨리 늘어나는 쪽을 가리키고, 퍼텐셜이 있다는 것은 벡터장이 모든 점에서 바로 그 방향과 크기를 갖는다는 뜻입니다. 산의 높이가 $g$이면 퍼텐셜이 있는 벡터장은 모든 점에서 오르막을 가리키는 화살표들입니다(꼭대기처럼 평평한 점에서는 화살표가 $0_{\mathbb{R}^n}$입니다).

화살표들은 높이의 차이만 정하고 해수면은 정하지 않으므로, 높이에 상수를 더해도 같은 화살표가 나옵니다((2)의 (i)). 거꾸로 화살표들이 같으면 높이는 상수만큼만 다를 수 있는데, 이것은 땅이 한 덩어리일 때의 이야기입니다. 서로 떨어진 두 섬은 해수면을 따로 정할 수 있으므로 두 퍼텐셜의 차가 섬마다 다른 상수일 수 있습니다(아래 반례).

## 증명

:::idea
편도함수가 모두 있고 그것이 연속인 $F_j$와 같으면 함수는 저절로 연속미분가능하고, 그 벡터는 편도함수를 늘어놓은 것입니다. 나머지는 편도함수의 계산 규칙과, 연결 열린집합에서 벡터가 $0$인 함수는 상수라는 것입니다.
:::

:::proof
"연속 ($n$)", "편도 ($n$)", "연속미분 ($n$)"은 차례로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]], [[partial-derivative|편도함수와 방향 미분계수]], [[continuously-differentiable-map|연속미분가능한 사상]]의 번호이다.

**1의 증명.** (가)이면 (나)는 정의이다. (나)라 하자. $F$는 연속이므로 연속 (1)에 의해 모든 $F_j$가 연속이다. 그래서 모든 $j$에서 $U$의 모든 점에서 $\partial_j g$가 있고 함수 $\partial_j g = F_j$가 연속이므로, 연속미분 (1)의 마지막 문장에 의해 $g$는 연속미분가능하고 (가)가 성립한다. (가)이면 연속미분가능의 정의에 의해 $g$는 $U$의 모든 점에서 미분가능하고, [[jacobian-matrix|야코비 행렬]]의 (4)에 의해 $x$에서의 벡터는 $j$에서의 값이 $\partial_j g(x) = F_j(x)$인 $\mathbb{R}^n$의 원소, 곧 $F(x)$이다. (다)이면 야코비 행렬의 (4)에 의해 모든 $j$에서 $\partial_j g(x)$가 있고 그것은 $x$에서의 벡터 $F(x)$의 $j$에서의 값 $F_j(x)$이므로 (나)가 성립한다.

**2의 증명.** (i): 편도 (6)의 (i)에 의해 값이 $c$인 상수함수의 모든 편도함수는 $0$이므로, 편도 (5)에 의해 $\partial_j (g + c)(x) = F_j(x) + 0 = F_j(x)$이다. (1)에 의해 $g + c$는 퍼텐셜이다.

(ii): $\varphi(x) = g(x) - h(x)$로 두자. 편도 (5)를 $g$와 $(-1)h$에 쓰면 모든 $x$와 $j$에서 $\partial_j \varphi(x)$가 있고 $F_j(x) - F_j(x) = 0$이다. 값이 $0_{\mathbb{R}^n}$인 상수 사상 $U \to \mathbb{R}^n$은 연속 (3)에 의해 연속이므로 벡터장이고, 그 성분은 모두 값이 $0$인 상수함수이다. (1)에 의해 $\varphi$는 이 벡터장의 퍼텐셜이고, (1)의 (다)에 의해 $U$의 모든 점에서 미분가능하며 그 벡터는 $0_{\mathbb{R}^n}$이다. [[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 (4)에 의해 $U$의 모든 점 $x$, $x'$에서 $\varphi(x) = \varphi(x')$이다. $U = \emptyset$이면 $c = 0$이 조건을 만족한다(따질 점이 없다). $U$가 원소 $x_0$을 가지면 $c = \varphi(x_0)$으로 두면 모든 $x \in U$에서 $g(x) - h(x) = \varphi(x) = c$, 곧 $g(x) = h(x) + c$이다([[real-number-arithmetic|실수의 계산 법칙]]).

**3의 증명.** (i): 연속 (3)에 의해 $\alpha F + \beta G$는 연속이므로 벡터장이고, 그 $j$번째 성분의 $x$에서의 값은 $\alpha F_j(x) + \beta G_j(x)$이다([[real-function-space|실숫값 함수의 공간]]의 연산). 편도 (5)에 의해 $\partial_j(\alpha g + \beta h)(x) = \alpha F_j(x) + \beta G_j(x)$이므로 (1)에 의해 결론이 성립한다. (ii): [[subspace-and-continuity]]의 (2)에 의해 $F|_V$는 연속이므로 $V$ 위의 벡터장이다. $x \in V$이면 편도 (1)의 (iii)에 의해 $\partial_j (g|_V)(x)$가 있고 $\partial_j g(x) = F_j(x) = (F|_V)_j(x)$와 같다. (1)에 의해 결론이 성립한다.

**4의 증명.** 연속미분 (1)의 마지막 문장에 의해 모든 $j$에서 $U$의 모든 점에서 $\partial_j g$가 있고 함수 $\partial_j g : U \to \mathbb{R}$가 연속이다. 진술의 사상의 $j$번째 성분은 $\partial_j g$이므로 연속 (1)에 의해 이 사상은 연속이고 벡터장이다. (1)의 (나)에 의해 $g$는 그 퍼텐셜이고, 마지막 문장은 [[jacobian-matrix|야코비 행렬]]의 (4)이다. $\blacksquare$
:::

## 예시와 반례

:::example[위치 벡터장의 퍼텐셜]
$U = \mathbb{R}^n$이고 $F(x) = x$인 벡터장(항등사상)을 생각해 봅시다. $g(x) = \frac{1}{2}(x_1^2 + \cdots + x_n^2) = \frac{1}{2}\lVert x \rVert^2$으로 두면, [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱과 합의 규칙과 (6)의 좌표 함수의 편도함수로 계산하면 $\partial_j g(x) = \frac{1}{2} \cdot 2x_j = x_j = F_j(x)$입니다. (1)의 (나)에 의해 $g$는 $F$의 퍼텐셜입니다. (2)의 (i)에 의해 $\frac{1}{2}\lVert x \rVert^2 + 7$도 퍼텐셜이고, $\mathbb{R}^n$은 볼록집합이라 [[convex-set|볼록집합]]의 (5)에 의해 연결 열린집합이므로 (2)의 (ii)에 의해 퍼텐셜은 모두 이 꼴입니다.
:::

:::example[n = 2 의 다항식 벡터장]
$U = \mathbb{R}^2$에서 성분이 $P(x, y) = 2xy$, $Q(x, y) = x^2$인 벡터장을 봅시다. $g(x, y) = x^2 y$로 두면 $y$를 고정하고 $x$로 미분해 $\partial_1 g(x, y) = 2xy$, $x$를 고정하고 $y$로 미분해 $\partial_2 g(x, y) = x^2$이므로 $g$는 퍼텐셜입니다. (3)의 (i)에 의해 $3g$는 $(6xy, 3x^2)$의 퍼텐셜이고, 앞 예시의 $\frac{1}{2}(x^2 + y^2)$와 더한 $x^2 y + \frac{1}{2}(x^2 + y^2)$는 $(2xy + x, x^2 + y)$의 퍼텐셜입니다.
:::

:::counterexample[떨어진 두 공에서 차가 상수가 아닌 두 퍼텐셜]
$V = B(0_{\mathbb{R}^n}, 1) \cup B(3e_1, 1)$은 $\mathbb{R}^n$의 열린집합이지만 연결 열린집합이 아닙니다([[zero-derivative-on-connected-open-set|연결 열린집합에서 도함수가 0 인 사상]]의 (5)). $V$ 위의 영벡터장 $0$에 대하여, 값이 $0$인 상수함수 $g$와, $B(0_{\mathbb{R}^n}, 1)$에서 $0$이고 $B(3e_1, 1)$에서 $1$인 함수 $h$는 모두 퍼텐셜입니다. $h$는 각 열린 공 안에서 상수이므로, 점 $x$에서 $e_j$ 방향으로 조금 움직여도 같은 공 안에 머물러 값이 바뀌지 않고 모든 편도함수가 $0$입니다. 그러나 $g - h$는 두 공에서 값이 $0$과 $-1$로 달라 상수가 아닙니다. (2)의 (ii)에서 연결이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$n = 1$이면 퍼텐셜은 무엇인가?]
$U \subseteq \mathbb{R}^1$이고 $F$가 벡터장일 때 $g : U \to \mathbb{R}$가 퍼텐셜이라는 것은, 모든 $x \in U$에서 $\partial_1 g(x)$, 곧 $\tau$에서의 값이 $g(x + \tau e_1)$인 실함수의 $0$에서의 미분계수가 $F_1(x)$라는 것입니다. $x = se_1$이고 $u(s) = g(se_1)$로 두면 이것은 $u'(s) = F_1(se_1)$이므로, 퍼텐셜은 한 변수 함수의 원시함수를 $\mathbb{R}^1$ 위로 옮긴 것입니다.
:::

:::check[$g$가 $F$의 퍼텐셜이면 $-g$는 무엇의 퍼텐셜인가?]
(3)의 (i)을 $G = F$, $h = g$, $\alpha = -1$, $\beta = 0$으로 쓰면 $-g$는 $x$에서의 값이 $-F(x)$인 벡터장의 퍼텐셜입니다.
:::
