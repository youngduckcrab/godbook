---
title: 속도의 합
title_en: Composition of Velocities
aliases: [속도의 합성, 속도 덧셈, 상대론적 속도 덧셈, 아인슈타인 덧셈, velocity addition, relativistic velocity addition, Einstein addition]
kind: theorem
field: relativity
msc: ["83A05", "15A63"]
level: undergrad
summary: 속도 v로 움직이는 관찰자가 w라고 잰 속도를 표준 관찰자가 재면 얼마인지를 식으로 구한다. 결과의 크기는 빛의 빠르기를 넘지 않고, 빛의 빠르기는 누구에게나 같다. 이 연산은 나란한 두 속도에서만 순서를 바꿀 수 있고 결합법칙도 성립하지 않는다.
requires: [minkowski-form, standard-inner-product, norm-in-inner-product-space, causal-vectors, inertial-observer, lorentz-boost, relative-velocity, cross-product, linear-independence, orthochronous-lorentz-group, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: zakamska-special-relativity
    loc: "5절, 식 (5.8)–(5.10), p.44; p.45"
    checked: original
    note: "출처의 (5.8)–(5.10)은 첫째 축 방향으로 움직이는 좌표계로 옮긴 속도의 성분이다. 출처는 p.45 에서 v 의 부호를 바꾸면 거꾸로 옮기는 식이 된다고 적고, 나란한 두 속도에서 결과가 빛의 빠르기를 넘지 않는 것과 빛의 빠르기가 그대로인 것을 계산한다. 이 항목의 (1)은 v 의 방향이 임의인 경우이다."
  - ref: odonnell-visser-wigner-rotation
    loc: "3.2절, 식 (3)–(5), p.8–9; 3.3절, 식 (11)–(14), p.11–12; 3.3.1절, 식 (15), p.12"
    checked: original
    note: "출처의 (13)의 v₂₁ 이 이 항목의 𝐯₁ ⊕ 𝐯₂ 이다. (15)는 이 항목의 (6)이고 출처는 확인을 독자에게 맡긴다. 출처의 (12)는 이 항목의 (3)에 있는 로런츠 인자의 식이다. 출처의 (3)과 (4)는 수직인 두 속도를 두 순서로 합한 것이어서 예시 '수직인 두 속도'와 같은 대상이다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.4절, 식 (56)–(57), p.20, 식 (58)–(59), p.21, 그림 1, p.22; 4.5절, 식 (70)–(73), p.23; 식 (79a), p.25"
    checked: original
    note: "출처는 두 부스트의 곱을 부스트와 회전으로 나누고 그 부스트의 속도를 별표 연산으로 적는다. 이 항목의 ⊕ 와 같은 연산이고 공간은 3차원이다. 출처의 (56a)는 오른쪽의 첨자가 둘 다 1 로 인쇄되어 있다. 출처는 (73)에서 결합법칙이 회전만큼 어긋나는 것을 적는다. (58)은 이 항목의 (1)에 해당하고, (59)는 순서를 바꾸면 결과가 회전만큼 달라진다는 것이다. 반례 '결합법칙이 성립하지 않는다'는 (73)과 같은 대상이다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.4.2절 Notion of rapidity, p.12"
    checked: original
    note: "출처는 신속도가 더해진다는 것에서 나란한 두 속도의 식을 얻는다. 이 항목의 (4)의 첫 식이다."
  - ref: jovanovic-affine-geometry-relativity
    loc: "5절, Problem 11, p.10"
    checked: original
    note: "출처는 공간이 1차원일 때 속도의 합의 식을 문제로 두고 두 가지 풀이 방법을 제시한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고 $\mathbb{R}^{1+n}$의 점을 $x = (x_0, \mathbf{x})$로 쓴다([[minkowski-form|민코프스키 공간]]). $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. 미래 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], 4-속도와 표준 관찰자는 [[inertial-observer|관성 관찰자와 4-속도]], 부스트 $L_u$와 로런츠 인자는 [[lorentz-boost|로런츠 부스트]]의 것이다. $\lVert \mathbf{v} \rVert < 1$이면 $\mathbf{v}$의 로런츠 인자를 $\gamma_{\mathbf{v}}$, 4-속도 $\gamma_{\mathbf{v}}(1, \mathbf{v})$를 $U(\mathbf{v})$로 쓴다.

**속도의 합.** $\mathbf{v}, \mathbf{w} \in \mathbb{R}^n$이고 $\lVert \mathbf{v} \rVert < 1$, $\lVert \mathbf{w} \rVert \le 1$이라 하자. $(1, \mathbf{w})$는 미래 벡터이므로 $L_{U(\mathbf{v})}(1, \mathbf{w})$도 미래 벡터이고 그 시간 성분은 양수이다. $L_{U(\mathbf{v})}(1, \mathbf{w})$의 공간 성분을 시간 성분으로 나눈 것을 $\mathbf{v} \oplus \mathbf{w}$로 쓰고 $\mathbf{v}$와 $\mathbf{w}$의 **속도의 합**이라 한다. 이 강의에서 두 속도 사이의 $\oplus$는 이 연산이고 직합이 아니다.

아래에서 따로 말하지 않으면 $\lVert \mathbf{v} \rVert < 1$, $\lVert \mathbf{w} \rVert \le 1$이다.

1. (공식) $1 + \langle \mathbf{v}, \mathbf{w} \rangle > 0$이고 $\gamma = \gamma_{\mathbf{v}}$로 쓰면
   $$
   \begin{aligned}
   &\mathbf{v} \oplus \mathbf{w} = \frac{1}{1 + \langle \mathbf{v}, \mathbf{w} \rangle} \\
   &\ \cdot \Bigl(\mathbf{v} + \frac{1}{\gamma}\mathbf{w} + \frac{\gamma\langle \mathbf{v}, \mathbf{w} \rangle}{1 + \gamma}\mathbf{v}\Bigr)
   \end{aligned}
   $$
   이다.
2. (크기)
   $$
   \begin{aligned}
   &1 - \lVert \mathbf{v} \oplus \mathbf{w} \rVert^2 \\
   &\quad = \frac{(1 - \lVert \mathbf{v} \rVert^2)(1 - \lVert \mathbf{w} \rVert^2)}{(1 + \langle \mathbf{v}, \mathbf{w} \rangle)^2}
   \end{aligned}
   $$
   이다. 따라서 $\lVert \mathbf{w} \rVert < 1$이면 $\lVert \mathbf{v} \oplus \mathbf{w} \rVert < 1$이고, $\lVert \mathbf{w} \rVert = 1$이면 $\lVert \mathbf{v} \oplus \mathbf{w} \rVert = 1$이다.
3. (4-속도로 쓴 것) $\lVert \mathbf{w} \rVert < 1$이면 $L_{U(\mathbf{v})}U(\mathbf{w}) = U(\mathbf{v} \oplus \mathbf{w})$이고
   $$
   \gamma_{\mathbf{v} \oplus \mathbf{w}} = \gamma_{\mathbf{v}}\gamma_{\mathbf{w}}\bigl(1 + \langle \mathbf{v}, \mathbf{w} \rangle\bigr)
   $$
   이다. 또 $u = U(\mathbf{v})$, $u' = U(\mathbf{v} \oplus \mathbf{w})$이면 [[relative-velocity|상대속도]] $v_u(u')$은 $L_u(0, \mathbf{w})$이다.
4. (나란한 속도와 수직인 속도) $\mathbf{e}$가 단위벡터이고 $\mathbf{v} = a\mathbf{e}$, $\mathbf{w} = b\mathbf{e}$이면
   $$
   \mathbf{v} \oplus \mathbf{w} = \frac{a + b}{1 + ab}\,\mathbf{e}
   $$
   이다. $\langle \mathbf{v}, \mathbf{w} \rangle = 0$이면 $\mathbf{v} \oplus \mathbf{w} = \mathbf{v} + \gamma_{\mathbf{v}}^{-1}\mathbf{w}$이다.
5. (항등원과 역) $\mathbf{0} \oplus \mathbf{w} = \mathbf{w}$이고 $\mathbf{v} \oplus \mathbf{0} = \mathbf{v}$이며 $\mathbf{v} \oplus (-\mathbf{v}) = \mathbf{0}$이다. 또
   $$
   (-\mathbf{v}) \oplus (\mathbf{v} \oplus \mathbf{w}) = \mathbf{w}
   $$
   이다.
6. ($n = 3$일 때의 크기) $n = 3$이면 [[cross-product|외적]]으로
   $$
   \lVert \mathbf{v} \oplus \mathbf{w} \rVert^2 = \frac{\lVert \mathbf{v} + \mathbf{w} \rVert^2 - \lVert \mathbf{v} \times \mathbf{w} \rVert^2}{(1 + \langle \mathbf{v}, \mathbf{w} \rangle)^2}
   $$
   이다.
7. (순서 바꾸기) $\lVert \mathbf{v} \rVert < 1$, $\lVert \mathbf{w} \rVert < 1$이면 $\lVert \mathbf{v} \oplus \mathbf{w} \rVert = \lVert \mathbf{w} \oplus \mathbf{v} \rVert$이다. $\mathbf{v} \oplus \mathbf{w} = \mathbf{w} \oplus \mathbf{v}$인 것은 정확히 $\mathbf{v}, \mathbf{w}$가 [[linear-independence|일차종속]]일 때이다.
:::

:::english
Let $n$ be a natural number, and write points of $\mathbb{R}^{1+n}$ as $x = (x_0, \mathbf{x})$. $\mathbb{R}^n$ carries the standard inner product and its norm. Future vectors, four-velocities, the standard observer, boosts $L_u$ and Lorentz factors are as in the earlier definitions. For $\lVert \mathbf{v} \rVert < 1$ write $\gamma_{\mathbf{v}}$ for the Lorentz factor of $\mathbf{v}$ and $U(\mathbf{v})$ for the four-velocity $\gamma_{\mathbf{v}}(1, \mathbf{v})$.

**Composition of velocities.** Let $\mathbf{v}, \mathbf{w} \in \mathbb{R}^n$ with $\lVert \mathbf{v} \rVert < 1$ and $\lVert \mathbf{w} \rVert \le 1$. Since $(1, \mathbf{w})$ is a future vector, so is $L_{U(\mathbf{v})}(1, \mathbf{w})$, and its time component is positive. The space component of $L_{U(\mathbf{v})}(1, \mathbf{w})$ divided by its time component is written $\mathbf{v} \oplus \mathbf{w}$ and called the **composition** of the velocities $\mathbf{v}$ and $\mathbf{w}$. In this course $\oplus$ between two velocities denotes this operation, not a direct sum.

Below, $\lVert \mathbf{v} \rVert < 1$ and $\lVert \mathbf{w} \rVert \le 1$ unless stated otherwise.

1. (Formula) $1 + \langle \mathbf{v}, \mathbf{w} \rangle > 0$, and with $\gamma = \gamma_{\mathbf{v}}$,
   $$
   \begin{aligned}
   &\mathbf{v} \oplus \mathbf{w} = \frac{1}{1 + \langle \mathbf{v}, \mathbf{w} \rangle} \\
   &\ \cdot \Bigl(\mathbf{v} + \frac{1}{\gamma}\mathbf{w} + \frac{\gamma\langle \mathbf{v}, \mathbf{w} \rangle}{1 + \gamma}\mathbf{v}\Bigr) .
   \end{aligned}
   $$
2. (Size)
   $$
   \begin{aligned}
   &1 - \lVert \mathbf{v} \oplus \mathbf{w} \rVert^2 \\
   &\quad = \frac{(1 - \lVert \mathbf{v} \rVert^2)(1 - \lVert \mathbf{w} \rVert^2)}{(1 + \langle \mathbf{v}, \mathbf{w} \rangle)^2} .
   \end{aligned}
   $$
   Hence $\lVert \mathbf{v} \oplus \mathbf{w} \rVert < 1$ if $\lVert \mathbf{w} \rVert < 1$, and $\lVert \mathbf{v} \oplus \mathbf{w} \rVert = 1$ if $\lVert \mathbf{w} \rVert = 1$.
3. (In terms of four-velocities) If $\lVert \mathbf{w} \rVert < 1$, then $L_{U(\mathbf{v})}U(\mathbf{w}) = U(\mathbf{v} \oplus \mathbf{w})$ and
   $$
   \gamma_{\mathbf{v} \oplus \mathbf{w}} = \gamma_{\mathbf{v}}\gamma_{\mathbf{w}}\bigl(1 + \langle \mathbf{v}, \mathbf{w} \rangle\bigr) .
   $$
   Moreover, if $u = U(\mathbf{v})$ and $u' = U(\mathbf{v} \oplus \mathbf{w})$, then the relative velocity $v_u(u')$ is $L_u(0, \mathbf{w})$.
4. (Parallel and orthogonal velocities) If $\mathbf{e}$ is a unit vector, $\mathbf{v} = a\mathbf{e}$ and $\mathbf{w} = b\mathbf{e}$, then
   $$
   \mathbf{v} \oplus \mathbf{w} = \frac{a + b}{1 + ab}\,\mathbf{e} .
   $$
   If $\langle \mathbf{v}, \mathbf{w} \rangle = 0$, then $\mathbf{v} \oplus \mathbf{w} = \mathbf{v} + \gamma_{\mathbf{v}}^{-1}\mathbf{w}$.
5. (Identity and inverses) $\mathbf{0} \oplus \mathbf{w} = \mathbf{w}$, $\mathbf{v} \oplus \mathbf{0} = \mathbf{v}$ and $\mathbf{v} \oplus (-\mathbf{v}) = \mathbf{0}$. Moreover
   $$
   (-\mathbf{v}) \oplus (\mathbf{v} \oplus \mathbf{w}) = \mathbf{w} .
   $$
6. (Size for $n = 3$) If $n = 3$, then in terms of the cross product
   $$
   \lVert \mathbf{v} \oplus \mathbf{w} \rVert^2 = \frac{\lVert \mathbf{v} + \mathbf{w} \rVert^2 - \lVert \mathbf{v} \times \mathbf{w} \rVert^2}{(1 + \langle \mathbf{v}, \mathbf{w} \rangle)^2} .
   $$
7. (Interchanging the order) If $\lVert \mathbf{v} \rVert < 1$ and $\lVert \mathbf{w} \rVert < 1$, then $\lVert \mathbf{v} \oplus \mathbf{w} \rVert = \lVert \mathbf{w} \oplus \mathbf{v} \rVert$. We have $\mathbf{v} \oplus \mathbf{w} = \mathbf{w} \oplus \mathbf{v}$ if and only if $\mathbf{v}, \mathbf{w}$ are linearly dependent.
:::

## 직관

속도 $\mathbf{v}$로 달리는 기차 안에서 공을 던지고, 기차에 탄 사람이 공의 속도를 $\mathbf{w}$라고 쟀다고 합시다. 철길에 선 사람이 재면 얼마일까요? 뉴턴의 역학에서는 $\mathbf{v} + \mathbf{w}$입니다. 여기서는 두 사람의 시간과 거리가 다르므로 고쳐야 합니다. 공의 자취는 기차의 좌표로 $(1, \mathbf{w})$ 방향이고, 부스트로 철길의 좌표로 옮기면 그 방향의 공간 성분과 시간 성분의 비가 답입니다.

식을 읽어 봅시다. 분모 $1 + \langle \mathbf{v}, \mathbf{w} \rangle$은 두 사람의 동시가 다르기 때문에 생기고, 수직 성분에 붙은 $1/\gamma$은 기차의 시계가 느리게 가는 것으로 보이기 때문에 생깁니다. 속도가 빛에 견주어 아주 작으면 둘 다 $1$에 가까워 보통의 합으로 돌아갑니다.

나란하지 않은 두 속도의 순서를 바꾸면 크기는 같고 방향이 달라집니다. 이때 두 부스트의 곱 $L_{U(\mathbf{v})}L_{U(\mathbf{w})}$이 부스트 하나가 아니라 부스트와 회전의 곱이고, 순서를 바꾼 것과는 그 회전만큼 다르기 때문입니다.

## 증명

:::idea
$L_u$의 식에 $(1, \mathbf{w})$를 넣으면 공식이 나온다. 크기에 관한 식은 $L_u$가 $q$를 보존한다는 것과 시간 성분만으로 나온다. 순서에 관한 진술은 $L_{U(\mathbf{v})}U(\mathbf{w})$의 공간 성분을 두 벡터의 일차결합으로 적고 계수를 견준다.
:::

:::hint
$L_{U(\mathbf{v})}(1, \mathbf{w}) = s(1, \mathbf{v} \oplus \mathbf{w})$에서 $s = \gamma_{\mathbf{v}}(1 + \langle \mathbf{v}, \mathbf{w} \rangle)$입니다. 양변의 $q$를 견주어 봅니다.
:::

:::hint
(7)에서는 $\mathbf{u} = \gamma_{\mathbf{v}}\mathbf{v}$와 $\mathbf{u}' = \gamma_{\mathbf{w}}\mathbf{w}$를 쓰면 식이 짧아집니다. 둘이 일차독립이면 계수가 하나하나 같아야 합니다.
:::

:::proof
$\gamma = \gamma_{\mathbf{v}}$, $u = U(\mathbf{v}) = (\gamma, \gamma\mathbf{v})$로 쓴다. "부스트의 ($k$)"는 [[lorentz-boost|로런츠 부스트]]의 번호이다. $q(1, \mathbf{w}) = -1 + \lVert \mathbf{w} \rVert^2 \le 0$이고 시간 성분이 $1$이므로 $(1, \mathbf{w})$는 미래 벡터이고, [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 (2)에 의해 그 상도 미래 벡터이다.

**(1)의 증명.** 부스트의 정의에 의해 $L_u(1, \mathbf{w})$의 시간 성분은
$$
s = \gamma\bigl(1 + \langle \mathbf{v}, \mathbf{w} \rangle\bigr)
$$
이고 공간 성분은
$$
\mathbf{w} + \Bigl(1 + \frac{\gamma\langle \mathbf{v}, \mathbf{w} \rangle}{1 + \gamma}\Bigr)\gamma\mathbf{v}
$$
이다. $s > 0$, $\gamma > 0$이므로 $1 + \langle \mathbf{v}, \mathbf{w} \rangle > 0$이다. 공간 성분을 $s$로 나누면 (1)의 식이다.

**(2)와 (3)의 증명.** $L_u(1, \mathbf{w}) = s(1, \mathbf{v} \oplus \mathbf{w})$이고 $L_u$는 $q$를 보존하므로
$$
-1 + \lVert \mathbf{w} \rVert^2 = s^2\bigl(-1 + \lVert \mathbf{v} \oplus \mathbf{w} \rVert^2\bigr)
$$
이다. $\gamma^{-2} = 1 - \lVert \mathbf{v} \rVert^2$을 넣으면 (2)의 식이고, 나머지는 이 식의 부호에서 나온다. $\lVert \mathbf{w} \rVert < 1$이면
$$
L_uU(\mathbf{w}) = \gamma_{\mathbf{w}}s\,(1, \mathbf{v} \oplus \mathbf{w})
$$
는 4-속도이므로 부스트의 (8)에 의해 $U(\mathbf{v} \oplus \mathbf{w})$이고 $\gamma_{\mathbf{w}}s = \gamma_{\mathbf{v} \oplus \mathbf{w}}$이다. 이때 $u = L_u e_0$, $u' = L_u U(\mathbf{w})$이므로 상대속도 항목의 (4)와 (3)에 의해 $v_u(u') = L_u v_{e_0}(U(\mathbf{w})) = L_u(0, \mathbf{w})$이다.

**(4)의 증명.** $\mathbf{v} = a\mathbf{e}$, $\mathbf{w} = b\mathbf{e}$이면 $\langle \mathbf{v}, \mathbf{w} \rangle = ab$이고 $\gamma^2 a^2 = \gamma^2 - 1 = (\gamma - 1)(\gamma + 1)$이므로
$$
\begin{aligned}
&a + \frac{b}{\gamma} + \frac{\gamma a^2 b}{1 + \gamma} \\
&\quad = a + \frac{b}{\gamma} + \frac{(\gamma - 1)b}{\gamma} = a + b
\end{aligned}
$$
이다. 이것을 (1)에 넣는다. $\langle \mathbf{v}, \mathbf{w} \rangle = 0$이면 (1)에서 바로 나온다.

**(5)의 증명.** $L_{e_0} = I_{n+1}$이므로 첫째 식이 나오고, 둘째 식은 (1)에 $\mathbf{w} = \mathbf{0}$을 넣은 것이며, 셋째 식은 (4)에서 $b = -a$인 경우이다($\mathbf{v} = \mathbf{0}$이면 첫째 식이다). 부스트의 (3)에 의해 $L_{U(-\mathbf{v})} = L_u^{-1}$이므로 $L_{U(-\mathbf{v})}(1, \mathbf{v} \oplus \mathbf{w}) = s^{-1}(1, \mathbf{w})$이다. (2)에 의해 $\lVert \mathbf{v} \oplus \mathbf{w} \rVert \le 1$이므로 왼쪽의 성분의 비는 $(-\mathbf{v}) \oplus (\mathbf{v} \oplus \mathbf{w})$이고 오른쪽의 비는 $\mathbf{w}$이다.

**(6)의 증명.** $c = \langle \mathbf{v}, \mathbf{w} \rangle$, $A = \lVert \mathbf{v} \rVert^2$, $B = \lVert \mathbf{w} \rVert^2$으로 쓰자. (2)에 의해 왼쪽에 $(1 + c)^2$을 곱한 것은
$$
\begin{aligned}
&(1 + c)^2 - (1 - A)(1 - B) \\
&\quad = (A + 2c + B) - (AB - c^2)
\end{aligned}
$$
이다. 첫 괄호는 $\lVert \mathbf{v} + \mathbf{w} \rVert^2$이고, 외적 항목의 (4)에 의해 둘째 괄호는 $\lVert \mathbf{v} \times \mathbf{w} \rVert^2$이다.

**(7)의 증명.** (2)의 오른쪽은 $\mathbf{v}$와 $\mathbf{w}$를 바꾸어도 같으므로 첫 문장이 나온다.

$\mathbf{v}, \mathbf{w}$가 일차종속이면 둘 다 한 단위벡터 $\mathbf{e}$의 실수배이고, (4)의 식은 $a$, $b$를 바꾸어도 같으므로 두 합이 같다.

이제 $\mathbf{v}, \mathbf{w}$가 일차독립이고 $\mathbf{v} \oplus \mathbf{w} = \mathbf{w} \oplus \mathbf{v}$라 하자. $\mathbf{u} = \gamma_{\mathbf{v}}\mathbf{v}$, $\mathbf{u}' = \gamma_{\mathbf{w}}\mathbf{w}$, $g = \gamma_{\mathbf{v}}$, $g' = \gamma_{\mathbf{w}}$, $m = \langle \mathbf{u}, \mathbf{u}' \rangle$로 쓴다. (3)에 의해 $L_{U(\mathbf{v})}U(\mathbf{w}) = L_{U(\mathbf{w})}U(\mathbf{v})$이고, 공간 성분을 견주면
$$
\begin{aligned}
&\mathbf{u}' + \Bigl(g' + \frac{m}{1 + g}\Bigr)\mathbf{u} \\
&\quad = \mathbf{u} + \Bigl(g + \frac{m}{1 + g'}\Bigr)\mathbf{u}'
\end{aligned}
$$
이다. $\mathbf{u}, \mathbf{u}'$은 일차독립이므로 계수가 같고
$$
\begin{aligned}
-m &= (g' - 1)(1 + g), \\
-m &= (g - 1)(1 + g')
\end{aligned}
$$
이다. 두 식을 빼면 $0 = 2(g' - g)$이므로 $g = g'$이고 $-m = g^2 - 1$이다. 그런데 $\lVert \mathbf{u} \rVert^2 = g^2 - 1$이고 $\lVert \mathbf{u}' \rVert^2 = g'^2 - 1$이므로 $|m| = \lVert \mathbf{u} \rVert\,\lVert \mathbf{u}' \rVert$이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 등호 조건에 의해 $\mathbf{u}, \mathbf{u}'$은 일차종속이 되어 모순이다.
:::

## 예시와 반례

:::example[나란한 두 속도]
$n = 1$에서 $\frac{1}{2} \oplus \frac{1}{2} = \frac{1}{1 + 1/4} = \frac{4}{5}$입니다. $\frac{3}{5} \oplus \frac{3}{5} = \frac{6/5}{34/25} = \frac{15}{17}$입니다. 한쪽이 $1$이면 $a \oplus 1 = \frac{a + 1}{1 + a} = 1$이므로 달리는 기차에서 앞으로 비춘 빛도 빠르기가 $1$입니다.
:::

:::example[수직인 두 속도]
$n = 2$이고 $\mathbf{v} = (\frac{3}{5}, 0)$, $\mathbf{w} = (0, \frac{3}{5})$이라 합시다. $\gamma_{\mathbf{v}} = \gamma_{\mathbf{w}} = \frac{5}{4}$이므로 (4)에 의해
$$
\begin{aligned}
\mathbf{v} \oplus \mathbf{w} &= \bigl(\tfrac{3}{5}, \tfrac{12}{25}\bigr), \\
\mathbf{w} \oplus \mathbf{v} &= \bigl(\tfrac{12}{25}, \tfrac{3}{5}\bigr)
\end{aligned}
$$
입니다. 크기의 제곱은 둘 다 $\frac{225 + 144}{625} = \frac{369}{625}$이고 방향이 다릅니다.
:::

:::counterexample[결합법칙이 성립하지 않는다]
위의 $\mathbf{v}$, $\mathbf{w}$와 $\mathbf{z} = (-\mathbf{w}) \oplus (-\mathbf{v})$를 봅시다. (1)의 식에서 두 속도의 부호를 모두 바꾸면 결과의 부호가 바뀌므로 $\mathbf{z} = -(\mathbf{w} \oplus \mathbf{v}) = (-\frac{12}{25}, -\frac{3}{5})$입니다. (5)의 둘째 줄의 식에 의해 $\mathbf{w} \oplus \mathbf{z} = -\mathbf{v}$이므로
$$
\mathbf{v} \oplus (\mathbf{w} \oplus \mathbf{z}) = \mathbf{0}
$$
입니다. $(\mathbf{v} \oplus \mathbf{w}) \oplus \mathbf{z}$도 $\mathbf{0}$이라면 (5)에 의해 $\mathbf{z} = -(\mathbf{v} \oplus \mathbf{w})$이어야 하는데 $(-\frac{3}{5}, -\frac{12}{25})$은 $\mathbf{z}$가 아닙니다. 그래서 $\{\mathbf{v} : \lVert \mathbf{v} \rVert < 1\}$은 $n \ge 2$이면 $\oplus$로 군이 되지 않습니다.
:::

:::counterexample[$\mathbf{w}$의 노름이 $1$보다 크면 합이 정해지지 않을 수 있다]
$n = 1$에서 $a = \frac{1}{2}$, $b = -2$이면 $1 + ab = 0$입니다. $(1, -2)$는 공간꼴이고 부스트로 옮기면 시간 성분이 $0$이 됩니다. 속도 $\frac{1}{2}$의 관찰자에게 속도 $-2$로 움직이는 것은 표준 관찰자에게는 한순간에 여러 곳에 있습니다.
:::

## 확인 질문

:::check[속도 $\frac{1}{2}$을 세 번 더하면 $1$을 넘는가?]
넘지 않습니다. $\frac{1}{2} \oplus \frac{1}{2} = \frac{4}{5}$이고 $\frac{1}{2} \oplus \frac{4}{5} = \frac{13/10}{7/5} = \frac{13}{14}$입니다. (2)에 의해 몇 번을 더해도 $1$보다 작습니다.
:::

:::check[$\mathbf{v} \oplus \mathbf{w}$의 $\mathbf{v}$와 $\mathbf{w}$는 각각 누가 잰 속도인가?]
$\mathbf{v}$는 표준 관찰자가 잰 기차의 속도이고, $\mathbf{w}$는 기차의 관찰자가 자기 좌표 $L_{U(\mathbf{v})}^{-1}x$로 잰 공의 속도입니다. 결과는 표준 관찰자가 잰 공의 속도입니다. 둘을 바꾸면 기차와 공의 빠르기를 바꾼 다른 상황이 됩니다.
:::
