---
title: 고립 영점의 지표
title_en: "The Index of an Isolated Zero of a Vector Field"
aliases: ["영점의 지표", "벡터장의 지표", "고립 영점", "비퇴화 영점", "index of a vector field", "index of an isolated zero", "nondegenerate zero"]
kind: theorem
field: low-dimensional-topology
msc: ["57R25", "55M25"]
level: undergrad
summary: "ℝⁿ 의 열린집합 위의 매끄러운 벡터장이 한 점에서만 0 이 될 때, 그 점을 품는 작은 공에서의 차수를 지표라 한다. 미분이 가역이면 지표는 행렬식의 부호이고, 좌표를 바꾸어도 지표는 같으며, 겹친 영점을 비퇴화 영점 여러 개로 풀어도 지표의 합은 변하지 않는다."
requires: [degree-over-a-point-of-a-compact-set, smooth-map-on-a-subset, open-ball, regular-value-of-a-smooth-map, sum-over-a-finite-set, brouwer-degree, unit-sphere-in-rn, boundary-orientation, plane-and-complex-plane, differentiation-rules-in-rn, determinant-of-product, heine-borel-in-rn, sard-theorem-for-manifolds, smooth-bump-functions, degree-from-the-boundary, brouwer-degree-properties]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "§14.2, p. 238; Lemma 14.3, p. 238–239; Theorem 14.4 의 증명, p. 239–240; Lemma 14.5 와 그 뒤 문단, p. 240"
    checked: original
    note: "출처는 다양체 위의 벡터장의 고립된 영점에서 국소좌표를 잡아 정규화한 사상 S^{n−1} → S^{n−1} 의 차수로 지표를 정하고, Lemma 14.3 에서 좌표를 고르는 데 따르지 않는다는 것과 비퇴화 영점에서 sign(det d_0 f_p) 와 같다는 것을 보인다. 이 항목은 공 위의 차수로 정하고 (6)에서 구면의 꼴과 같음을 보인다. 출처의 증명은 옮긴 공의 경계와 작은 구면 사이의 보르디즘을 쓰며, 좌표의 방향이 전체의 방향과 맞는다고 놓는다. 이 항목의 (3)은 방향을 뒤집는 좌표 바꾸기도 허락하고, 벡터장을 조금 옮겨 영점을 비퇴화로 만든 뒤 영점마다 행렬식을 견준다. (4)는 출처의 Theorem 14.4 의 증명에서 가까운 비퇴화 단면으로 바꾸는 걸음에 해당한다. p. 240 은 지표가 영점에서의 국소 방향을 고르는 데 따르지 않는다고 적는다. (3)에서 방향을 뒤집는 좌표 바꾸기를 허락하는 것이 이것이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "Definition 2.8.1, p. 38; §2.7, Definition 2.7.10 뒤의 문단들, p. 37–38"
    checked: original
    note: "출처는 고립된 영점 둘레의 작은 구면으로 벡터장을 제한하고 노름으로 나눈 사상의 차수를 지표라 하고, 구면을 고르는 데와 벡터장의 호모토피에 따르지 않는다고 적는다. (6)의 (i)이 이 정의이다. p. 37–38 은 고립된 고정점을 작은 변형으로 여러 개의 비퇴화 고정점으로 나누어도 차수의 합이 그대로라는 것을 보인다. (4)는 벡터장에서 같은 일을 한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
차수 $\deg(f, D, y)$와 $0$이 아닌 실수의 부호 $\operatorname{sgn}$은 [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]의 것이고, 매끄러운 사상과 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 닫힌 공 $C(z, r)$와 열린 공 $B(z, r)$는 [[open-ball|열린 공]], 정칙값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $n$은 자연수이고 $U \subseteq \mathbb{R}^n$은 열린집합이다.

**벡터장과 고립 영점.** 매끄러운 사상 $v : U \to \mathbb{R}^n$을 $U$ 위의 매끄러운 벡터장이라 한다. $v(z) = 0_{\mathbb{R}^n}$인 $z \in U$를 $v$의 **영점**(zero)이라 한다. $z$가 $v$의 영점이고, $C(z, r) \subseteq U$이며 $C(z, r)$에 드는 $v$의 영점이 $z$뿐인 $r > 0$이 있으면 $z$를 $v$의 **고립 영점**(isolated zero)이라 하고, 이런 $r$을 $z$를 떼어 놓는 반지름이라 하자.

**영점의 지표.** $z$가 $v$의 고립 영점이고 $r$이 $z$를 떼어 놓는 반지름일 때
$$
\operatorname{ind}_z(v) = \deg(v, C(z, r), 0_{\mathbb{R}^n})
$$
으로 정한다. 아래 (1)의 (i)에 의해 이 정수는 $r$에 따르지 않는다. 이것을 $v$의 $z$에서의 **지표**(index)라 한다. 부분군의 지표, 유한 아벨군이나 표현의 지표(character)와는 다른 말이다.

다음이 성립한다.

1. (정하는 데 쓴 집합에 따르지 않는다) $v : U \to \mathbb{R}^n$이 매끄러운 벡터장이라 하자.
   - (i) $z$가 $v$의 고립 영점이고 $D \subseteq U$가 콤팩트이며 $z \in \operatorname{Int} D$이고 $D$에 드는 $v$의 영점이 $z$뿐이면 $\deg(v, D, 0_{\mathbb{R}^n}) = \operatorname{ind}_z(v)$이다.
   - (ii) $z$가 $v$의 고립 영점이고 $O \subseteq U$가 $z$를 품는 열린집합이며 $O$에서 $v$와 같은 매끄러운 벡터장 $v' : U' \to \mathbb{R}^n$ ($O \subseteq U' \subseteq \mathbb{R}^n$, $U'$은 열린집합)이 있으면, $z$는 $v'$의 고립 영점이고 $\operatorname{ind}_z(v') = \operatorname{ind}_z(v)$이다.
   - (iii) (지표의 합) $D \subseteq \mathbb{R}^n$이 콤팩트이고 $f : D \to \mathbb{R}^n$이 매끄러우며, $\partial D$에서 $f$는 영벡터가 아니고 $f(x) = 0_{\mathbb{R}^n}$인 $x \in D$ 전체의 집합 $Z$가 유한집합이면, $Z$의 점은 $\operatorname{Int} D$ 위의 벡터장 $f|_{\operatorname{Int} D}$의 고립 영점이고
     $$
     \begin{aligned}
     &\deg(f, D, 0_{\mathbb{R}^n}) \\
     &\quad = \sum_{z \in Z} \operatorname{ind}_z(f|_{\operatorname{Int} D})
     \end{aligned}
     $$
     이다.
2. (비퇴화 영점) $z$가 $v$의 영점이고 $\det Dv(z) \ne 0$이면 $z$를 $v$의 **비퇴화 영점**(nondegenerate zero)이라 한다. 비퇴화 영점은 고립 영점이고 $\operatorname{ind}_z(v) = \operatorname{sgn} \det Dv(z)$이다.
3. (좌표 바꾸기) $U' \subseteq \mathbb{R}^n$이 열린집합이고 $\varphi : U \to U'$이 매끄러운 미분동형이며, $x \in U$에서
   $$
   v'(\varphi(x)) = D\varphi(x)v(x)
   $$
   로 정한 벡터장을 $v' : U' \to \mathbb{R}^n$이라 하자. $v'$은 매끄럽다.
   - (i) $D \subseteq U$가 콤팩트이고 $\partial D$에 $v$의 영점이 없으면, $\varphi(D)$는 콤팩트이고 $\partial\varphi(D) = \varphi(\partial D)$이며 $\deg(v', \varphi(D), 0_{\mathbb{R}^n}) = \deg(v, D, 0_{\mathbb{R}^n})$이다.
   - (ii) $z$가 $v$의 고립 영점인 것은 정확히 $\varphi(z)$가 $v'$의 고립 영점일 때이고, 이때 $\operatorname{ind}_{\varphi(z)}(v') = \operatorname{ind}_z(v)$이다. $\det D\varphi(z)$의 부호는 상관없다.
4. (영점을 비퇴화로 고치기) $z$가 $v$의 고립 영점이고 $O \subseteq U$가 $z$를 품는 열린집합이라 하자. 그러면 $C(z, r) \subseteq O$인 $r > 0$과 매끄러운 벡터장 $w : U \to \mathbb{R}^n$이 있어 다음이 성립한다.
   - (i) $C(z, r)$에 드는 $v$의 영점은 $z$뿐이고, $x \in U$이고 $x \notin B(z, r)$이면 $w(x) = v(x)$이다.
   - (ii) $C(z, r)$에 드는 $w$의 영점은 유한 개이고 모두 $B(z, r)$에 드는 비퇴화 영점이며, 그 점들에서의 $w$의 지표의 합은 $\operatorname{ind}_z(v)$이다.
5. (부호와 양수배) $z$가 $v$의 고립 영점이면 $-v$의 고립 영점이고 $\operatorname{ind}_z(-v) = (-1)^n \operatorname{ind}_z(v)$이다. $u : U \to \mathbb{R}$가 매끄럽고 모든 값이 양수이면 $z$는 $uv$의 고립 영점이고 $\operatorname{ind}_z(uv) = \operatorname{ind}_z(v)$이다.
6. (구면에서 읽기) $z$가 $v$의 고립 영점이고 $r$이 $z$를 떼어 놓는 반지름이라 하자.
   - (i) $n \ge 2$이면 $\operatorname{ind}_z(v)$는 $x$를 $\lVert v(z + rx) \rVert^{-1}v(z + rx)$로 보내는 사상 $\mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$의 [[brouwer-degree|브라우어 차수]]이다. [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^{n-1}$에는 [[boundary-orientation|경계의 방향]]의 (5)의 표준 방향을 준다.
   - (ii) $n = 1$이고 $z = ae_1$, $v(te_1) = u(t)e_1$이면 $\operatorname{ind}_z(v) = \tfrac{1}{2}(\operatorname{sgn} u(a + r) - \operatorname{sgn} u(a - r))$이다. 따라서 $n = 1$이면 지표는 $-1$, $0$, $1$ 가운데 하나이다.
7. (평면에서는 모든 정수가 지표이다) $\mathbb{R}^2$의 점을 [[plane-and-complex-plane|ℝ² 와 ℂ 의 대응]]으로 복소수로 보고 $k$를 자연수라 하자. $x$를 $x^k$로 보내는 벡터장과 $x$를 $\overline{x}^{\,k}$로 보내는 벡터장은 $0$만을 영점으로 갖고, $0$에서의 지표는 차례로 $k$와 $-k$이다. $x = (x_1, x_2)$를 $(x_1^2, x_2)$로 보내는 벡터장은 $0$만을 영점으로 갖고 $0$에서의 지표는 $0$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^n$ be open and $v : U \to \mathbb{R}^n$ a smooth vector field. If $z$ is an isolated zero of $v$, its index $\operatorname{ind}_z(v)$ is $\deg(v, C(z, r), 0)$ for a small closed ball.

1. The index depends only on $v$ near $z$, may be computed on any compact set having $z$ as its only zero, in its interior, and a degree over $0$ is the sum of the indices of the zeros when these are finitely many.
2. If $\det Dv(z) \ne 0$ the zero is called nondegenerate; it is isolated and has index $\operatorname{sgn} \det Dv(z)$.
3. The degree over $0$ and the index are preserved when $v$ is transported by a diffeomorphism $\varphi$ of open sets, orientation preserving or not.
4. An isolated zero can be split, by changing $v$ only in a small ball, into finitely many nondegenerate zeros whose indices add up to $\operatorname{ind}_z(v)$.
5. $\operatorname{ind}_z(-v) = (-1)^n \operatorname{ind}_z(v)$, and multiplying by a positive function does not change the index.
6. For $n \ge 2$ the index is the Brouwer degree of the normalised field on a small sphere; for $n = 1$ it is half a difference of signs, hence $-1$, $0$ or $1$.
7. In the plane, $x^k$ and $\overline{x}^{\,k}$ have index $k$ and $-k$ at $0$, and $(x_1^2, x_2)$ has index $0$.
:::

## 직관

지도 위의 모든 곳에 바람의 방향과 세기를 화살표로 그렸다고 합시다. 바람이 멎은 곳이 벡터장의 영점입니다. 영점 둘레를 작은 원으로 한 바퀴 돌며 화살표를 보면, 바람이 사방으로 퍼져 나가는 곳이나 빙빙 도는 곳에서는 화살표가 나와 같은 쪽으로 한 바퀴 돕니다. 바람이 두 방향으로 밀려와 다른 두 방향으로 빠지는 고개 같은 곳에서는 화살표가 거꾸로 한 바퀴 돕니다. 앞의 것이 지표 $1$, 뒤의 것이 지표 $-1$입니다.

지표에서 중요한 것은 세 가지입니다. 첫째, 미분만 보면 대개 바로 알 수 있습니다((2)). 둘째, 지도를 구부려 다시 그려도, 심지어 거울에 비추어 그려도 지표는 그대로입니다((3)). 그래서 좌표를 하나로 정할 수 없는 곡면 위에서도 지표를 말할 수 있습니다. 셋째, 지표가 큰 영점은 단순한 영점 여러 개가 겹친 것입니다((4)). $z^2$의 영점은 $z^2 - c$의 영점 두 개가 겹친 것이고, $2 = 1 + 1$입니다.

:::figure{name="index-of-an-isolated-zero" alt="왼쪽은 복소수로 쓴 벡터장 x²의 화살표들과 영점 둘레의 원이다. 원 위의 점이 120도 도는 동안 그 점의 벡터는, 오른쪽의 방향판에서 보듯 시계 반대 방향으로 240도 돈다."}
$n = 2$일 때 영점 둘레의 원 위에서 점을 옮기며 벡터의 방향을 따라갑니다. 화살표는 방향만 나타내고 길이는 같게 그렸습니다. $k$가 양수이면 $x^k$, 음수이면 $\overline{x}^{\,|k|}$, $0$이면 $(x_1^2, x_2)$이고, 한 바퀴를 마쳤을 때 돈 횟수가 지표입니다. $k = 1$에서 모든 벡터를 $90°$, $180°$ 돌리면 제자리를 도는 것과 모여드는 것이 되지만 지표는 $1$ 그대로입니다.
:::

## 증명

:::idea
모두 [[degree-over-a-point-of-a-compact-set|콤팩트 집합 위의 사상의 차수]]에서 나온다. 가장 손이 가는 것은 (3)이다. $v$ 대신 작은 정칙값 $c$를 뺀 $v - c$를 옮기면 영점이 모두 비퇴화가 되고, 영점에서는 $\varphi$의 이계 미분이 사라져 옮긴 벡터장의 미분이 $D\varphi\,Dw\,D\varphi^{-1}$이 된다. 행렬식은 그대로이다.
:::

:::hint
$w(z) = 0$일 때, $x$에서의 값이 $D\varphi(x)w(x)$인 사상의 $z$에서의 미분에는 $D\varphi$를 미분한 항이 남는가?
:::

:::hint
(4)에서 $v$를 공 $C(z, \tfrac{r}{2})$에서는 $v - c$로, $B(z, r)$ 밖에서는 $v$로 두고 싶다. 둘 사이의 껍질에서 영점이 생기지 않으려면 $c$가 얼마나 작아야 하는가?
:::

:::proof
$0$은 $0_{\mathbb{R}^n}$을 뜻하고, 차수의 (1)–(8)은 콤팩트 집합 위의 사상의 차수의 것이다. 닫힌 공 $C(z, r)$의 내부는 $B(z, r)$이고 경계는 $\{x \in \mathbb{R}^n : \lVert x - z \rVert = r\}$이다.

**(1).** (i) $r$이 $z$를 떼어 놓는 반지름이고 $D$가 (i)의 집합이면, $C(z, s) \subseteq D$이고 $s \le r$인 $s > 0$이 있다. $D$에서 영점은 $z$뿐이고 $z \in B(z, s)$이므로 차수의 (5)를 $D$와 조각 하나 $C(z, s)$에 쓰면 $\deg(v, D, 0) = \deg(v, C(z, s), 0)$이다. $D$ 대신 $C(z, r)$를 써도 되므로 이 값은 $\deg(v, C(z, r), 0)$이다. 특히 떼어 놓는 두 반지름은 같은 값을 준다. (ii) $C(z, s) \subseteq O$이고 $s \le r$인 $s$에서 두 차수는 같은 사상의 차수이다.

(iii) $Z \subseteq \operatorname{Int} D$이다. $Z$가 유한집합이므로 $s > 0$을 작게 잡아 $z \in Z$에 대한 $C(z, s)$들이 $\operatorname{Int} D$에 포함되고 서로 만나지 않게 할 수 있다. $s$는 모든 $z \in Z$를 떼어 놓는 반지름이고, 차수의 (5)가 주장이다. $Z = \emptyset$이면 차수의 (6)에 의해 양쪽이 $0$이다.

**(2).** $Dv(z)$가 가역이므로 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $v$는 $z$를 품는 어떤 열린집합에서 단사이다. 그 집합에 포함된 $C(z, r)$에서 영점은 $z$뿐이고 $z$에서 전미분이 가역이므로 $0$은 $v|_{B(z, r)}$의 정칙값이다. 차수의 (2)의 (i)에 의해 $\operatorname{ind}_z(v) = \operatorname{sgn} \det Dv(z)$이다.

**(3).** $v' = (D\varphi \cdot v) \circ \varphi^{-1}$이고, $D\varphi(x)v(x)$의 성분은 매끄러운 함수들의 곱의 합이므로 $v'$은 매끄럽다. 모든 $D\varphi(x)$는 가역이므로 $v'(\varphi(x)) = 0$인 것은 정확히 $v(x) = 0$일 때이다.

(i) $\varphi$는 위상동형사상이므로 $\varphi(D)$는 콤팩트이고, $U$와 $U'$이 $\mathbb{R}^n$의 열린집합이므로 $\varphi$는 $\operatorname{Int} D$를 $\operatorname{Int} \varphi(D)$로 보낸다. 따라서 $\partial\varphi(D) = \varphi(\partial D)$이고 $\deg(v', \varphi(D), 0)$이 정해진다. $\partial D = \emptyset$이면 $D = \emptyset$이고 양쪽이 $0$이다. $\partial D \ne \emptyset$이라 하고, $(v, D, 0)$의 가까운 정칙값 $c$를 잡는다. 모든 $x \in \partial D$에서 $\lVert c \rVert < \lVert v(x) \rVert$이다. $w = v - c$로 쓰고 $w'(\varphi(x)) = D\varphi(x)w(x)$로 둔다. 차수의 (2)에 의해
$$
\begin{aligned}
\deg(v, D, 0) &= \deg(v, D, c) \\
&= \deg(w, D, 0)
\end{aligned}
$$
이다. $\varphi(D)$의 점 $\varphi(x)$와 $0 \le t \le 1$에서
$$
F(te_1 \frown \varphi(x)) = D\varphi(x)\bigl(v(x) - tc\bigr)
$$
로 정한 사상은 매끄럽고, $x \in \partial D$이면 $v(x) \ne tc$이므로 영벡터가 아니다. 차수의 (3)에 의해 $\deg(v', \varphi(D), 0) = \deg(w', \varphi(D), 0)$이다.

$w$의 영점은 유한 개이고 모두 $\operatorname{Int} D$에 들며 그 점에서 $Dw$는 가역이다. $w'$의 영점은 그 점들의 $\varphi$에 의한 상이다. $z$를 $w$의 영점이라 하자. $D\varphi(x)w(x)$는 $j$번째 성분 $w_j(x)$를 벡터 $\partial_j\varphi(x)$에 곱해 더한 것이고 $w_j(z) = 0$이므로, 곱의 미분([[differentiation-rules-in-rn|전미분의 규칙]]의 (4))에서 $\partial_j\varphi$를 미분한 항은 $0$이다. 따라서
$$
\begin{aligned}
&Dw'(\varphi(z)) \circ D\varphi(z) \\
&\quad = D\varphi(z) \circ Dw(z)
\end{aligned}
$$
이고, 행렬식을 취하면([[determinant-of-product|곱의 행렬식]]) $\det Dw'(\varphi(z)) = \det Dw(z) \ne 0$이다. $0$은 $w|_{\operatorname{Int} D}$와 $w'|_{\operatorname{Int} \varphi(D)}$의 정칙값이고 대응하는 영점의 부호가 같으므로 차수의 (2)의 (i)에 의해 $\deg(w', \varphi(D), 0) = \deg(w, D, 0)$이다.

(ii) 고립 영점에 관한 말은 $\varphi$가 위상동형사상이고 영점을 영점으로 보내기 때문이다. $D = C(z, r)$에 (i)을 쓰면 왼쪽은 (1)의 (i)에 의해 $\operatorname{ind}_{\varphi(z)}(v')$이다.

**(4).** $C(z, r) \subseteq O$이고 $r$이 $z$를 떼어 놓는 반지름이게 $r$을 잡는다. $\mu$를 $\tfrac{r}{2} \le \lVert x - z \rVert \le r$에서의 $\lVert v(x) \rVert$의 최솟값이라 하면([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (4)) $\mu > 0$이다. [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)에 의해 $\lVert c \rVert < \mu$이고 $v|_{B(z, r/2)}$의 정칙값인 $c$가 있다. $\beta$를 $C(z, \tfrac{r}{2})$와 $B(z, r)$의 범프 함수([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2))라 하고 $w = v - \beta c$로 정한다. $w$는 매끄럽고 $B(z, r)$ 밖에서 $v$와 같다.

$\tfrac{r}{2} \le \lVert x - z \rVert \le r$이면 $\lVert w(x) \rVert \ge \mu - \lVert c \rVert > 0$이다. 따라서 $C(z, r)$에 드는 $w$의 영점은 모두 $B(z, \tfrac{r}{2})$에 들고, 거기서 $w = v - c$이므로 비퇴화이다. $c$는 $(v, C(z, \tfrac{r}{2}), 0)$의 가까운 정칙값이므로 이 영점은 유한 개이고, 영점에서의 $\operatorname{sgn} \det Dw = \operatorname{sgn} \det Dv$의 합은 $\deg(v, C(z, \tfrac{r}{2}), 0) = \operatorname{ind}_z(v)$이다. (2)에 의해 이 합은 $w$의 지표의 합이다.

**(5).** 첫째는 차수의 (7)이다. 둘째는 $C(z, r)$에서 $F(te_1 \frown x) = \bigl((1 - t) + tu(x)\bigr)v(x)$로 정한 사상에 차수의 (3)을 쓴다. 괄호 안의 수는 양수이므로 경계에서 영벡터가 아니다.

**(6).** (i)은 [[degree-from-the-boundary|경계에서 읽는 차수]]의 (3)이다. (ii)는 차수의 (8)이다. $\operatorname{sgn}$은 $1$이나 $-1$이므로 차의 반은 $-1$, $0$, $1$ 가운데 하나이다.

**(7).** 세 벡터장의 성분은 $x_1$, $x_2$의 다항식이므로 매끄럽고, 영점이 $0$뿐인 것은 식에서 보인다. 첫째와 둘째에는 $r = 1$로 (6)의 (i)을 쓴다. $|x| = 1$이면 $|x^k| = |\overline{x}^{\,k}| = 1$이므로 두 사상은 원 $\mathbb{S}^1$에서 $x$를 $x^k$로 보내는 $f_k$와, $f_k$에 둘째 좌표의 부호를 바꾸는 사상을 합성한 것이다. [[brouwer-degree-properties|브라우어 차수의 성질과 연속함수]]의 (7)에 의해 차수는 $k$와 $-k$이다. 셋째는 $F(te_1 \frown x) = (x_1^2 + t, x_2)$로 정한 사상을 닫힌 단위원판에서 쓴다. $F = 0$인 것은 $t = 0$이고 $x = 0$일 때뿐이므로 경계에서 영벡터가 아니다. $t = 1$이면 영점이 없으므로 차수의 (3)과 (6)에 의해 지표는 $0$이다.
:::

## 예시와 반례

:::example[평면의 여러 영점]
원점에서 $v$의 미분의 행렬식을 봅시다. 퍼져 나가는 $(x_1, x_2)$와 모여드는 $(-x_1, -x_2)$는 행렬식이 $1$이고, 제자리를 도는 $(-x_2, x_1)$도 행렬식이 $1$입니다. 셋 다 지표가 $1$입니다. 안장 모양의 $(x_1, -x_2)$는 행렬식이 $-1$이므로 지표가 $-1$입니다. 지표는 퍼지는지 모이는지 도는지를 가르지 못합니다. 자율 미분방정식 $x' = v(x)$의 평형점은 $v$의 영점입니다. 지표가 $1$이라는 것만으로는 평형점이 안정한지 알 수 없습니다. 퍼지는 것과 모이는 것이 모두 $1$이기 때문입니다.
:::

:::example[지표 2 인 영점을 둘로 풀기]
복소수로 쓴 $v(x) = x^2$의 원점에서 미분은 영사상입니다. $x^2 - c$ ($c \ne 0$)로 옮기면 영점은 $c$의 두 제곱근이고, 각각에서 미분은 복소수 $2x$를 곱하는 사상이라 행렬식이 $4|x|^2 > 0$입니다. 지표 $1$인 영점 두 개이고 합은 $2$입니다. 켤레로 바꾼 $\overline{x}^{\,2}$에서는 행렬식이 $-4|x|^2$이 되어 지표 $-1$인 영점 두 개가 나옵니다.
:::

:::counterexample[고립되지 않은 영점]
$v(x) = (x_1, 0)$의 영점은 직선 $x_1 = 0$ 전체입니다. 원점을 가운데로 한 모든 원에 영점이 두 개씩 있으므로 어떤 공에서도 $\deg(v, C(0, r), 0)$을 정할 수 없습니다. 고립이라는 가정 없이는 지표를 말하지 않습니다.
:::

:::counterexample[모여드는 영점의 지표가 늘 $1$은 아니다]
$v(x) = -x$의 지표는 $(-1)^n$입니다. $n = 1$이나 $n = 3$이면 $-1$입니다. 평면에서만 보면 퍼지는 것과 모이는 것이 같은 지표를 가져서 놓치기 쉽습니다.
:::

## 확인 질문

:::check[지표가 $0$인 고립 영점은 벡터장을 조금 고쳐 없앨 수 있는가? (7)의 셋째 벡터장으로 답하라.]
이 벡터장에서는 됩니다. $(x_1^2 + t, x_2)$는 $t > 0$이면 영점이 없습니다. $t < 0$이면 영점이 $(\sqrt{-t}, 0)$과 $(-\sqrt{-t}, 0)$ 둘이고 행렬식 $2x_1$의 부호는 $1$과 $-1$이어서 합은 역시 $0$입니다.
:::

:::check[(3)에서 $\varphi$가 방향을 뒤집어도 지표가 같은데, 브라우어 차수는 방향을 하나 바꾸면 부호가 바뀐다. 왜 다른가?]
벡터장을 옮길 때는 점과 벡터를 함께 옮깁니다. 출발하는 쪽과 과녁의 방향이 동시에 뒤집히므로 부호가 두 번 바뀝니다. 식으로는 $D\varphi\,Dw\,D\varphi^{-1}$의 행렬식에서 $\det D\varphi$가 약분됩니다.
:::
