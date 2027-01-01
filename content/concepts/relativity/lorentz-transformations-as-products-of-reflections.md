---
title: 반사의 곱인 로런츠 변환
title_en: Lorentz Transformations as Products of Reflections
aliases: [민코프스키 공간의 반사, 로런츠 반사, 카르탕–디외도네 정리의 민코프스키 공간판, Cartan–Dieudonné theorem for Minkowski space, Lorentz reflection, reflection in Minkowski space]
kind: theorem
field: relativity
msc: ["83A05", "15A63", "20H15"]
level: undergrad
summary: 빛꼴이 아닌 벡터마다 그 벡터를 뒤집고 직교하는 벡터를 그대로 두는 반사가 있다. 공간의 차원이 n 이면 로런츠 변환은 모두 이런 반사 n + 1 개 이하의 곱이고, 이 개수는 더 줄일 수 없다. 반사의 종류별 개수의 홀짝이 로런츠 군의 어느 조각에 드는지를 정한다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, lorentz-group, orthochronous-lorentz-group, rotation-group, orthogonal-maps-examples, isometries-as-products-of-reflections, determinant-of-product, norm-in-inner-product-space]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.3절, 식 (12)와 Theorem 2(Cartan, Dieudonné)와 그 증명, p.9"
    checked: original
    note: "출처는 비퇴화 대칭 형식이 있는 차원 n 의 벡터공간에서 등거리변환이 반사 n 개 이하의 합성이라고 진술하고, 완전한 증명은 다른 책으로 미룬 채 2n − 1 개 이하임을 귀납법으로 보인다. 출처의 n 은 시공간의 차원이어서 이 항목의 n + 1 이다. 출처의 형식은 시간꼴 벡터의 제곱이 양수인 부호이고, 반사의 식 (12)는 형식의 부호를 바꾸어도 같다. 이 항목의 증명은 출처와 다르다. Λe₀ 을 반사 하나로 e₀ 에 되돌린 다음 유클리드 공간의 직교행렬이 반사 n 개 이하의 곱이라는 것을 쓴다. 반례 '차가 빛꼴이면 반사 하나로 옮길 수 없다'는 출처의 증명에서 v − w 의 제곱이 0 이면 v + w 를 쓰는 부분과 같은 발상이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계(n = 1, χ = 0, 단위행렬)를 넣어 설명 문장 여섯과 인용 번호 하나를 고쳤다. 지휘자가 진술·증명과 예시의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 행렬 $J = \operatorname{diag}(-1, 1, \dots, 1)$, 표준기저 $e_0, \dots, e_n$은 [[minkowski-form|민코프스키 공간]]의 것이다. 벡터의 종류는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]], $w^{\perp}$은 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]], $\operatorname{O}(1, n)$과 $\operatorname{diag}(1, Q)$는 [[lorentz-group|로런츠 군]], $\operatorname{O}^{+}(1, n)$, $\operatorname{SO}^{+}(1, n)$과 첫 성분의 부호 $\sigma$는 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 것이다.

**반사.** $w \in \mathbb{R}^{1+n}$이고 $q(w) \ne 0$일 때, 모든 $x$에서
$$
s_w x = x - \frac{2\eta(x, w)}{q(w)}\,w
$$
인 $(n+1) \times (n+1)$ 실행렬 $s_w$를 $w$에 대한 **반사**(reflection)라 한다. 오른쪽이 $x$에 대해 선형이므로 이런 행렬은 하나 있고 하나뿐이다. 빛꼴 벡터에 대한 반사는 없다. 반사 $k$개의 곱은 $k = 0$이면 $I_{n+1}$을 뜻한다.

1. (기본 성질) $q(w) \ne 0$이라 하자. $s_w \in \operatorname{O}(1, n)$이고 $s_w s_w = I_{n+1}$이며 $\det s_w = -1$이다. $s_w w = -w$이고, $s_w x = x$인 것은 정확히 $x \in w^{\perp}$일 때이다. $c \ne 0$인 실수 $c$에서 $s_{cw} = s_w$이다. $w$가 공간꼴이면 $\sigma(s_w) = 1$이고, 시간꼴이면 $\sigma(s_w) = -1$이다.
2. (두 벡터를 맞바꾸는 반사) $x \ne y$이고 $q(x) = q(y)$라 하자. $s_w x = y$인 반사 $s_w$가 있는 것은 정확히 $q(x - y) \ne 0$일 때이고, 그런 반사는 $s_{x-y}$ 하나뿐이며 $s_{x-y}y = x$이다.
3. (공간의 반사) $\mathbf{e} \in \mathbb{R}^n$이 [[norm-in-inner-product-space|단위벡터]]이면 $s_{(0, \mathbf{e})} = \operatorname{diag}(1, [H_{\mathbf{e}}])$이다. $[H_{\mathbf{e}}]$는 [[orthogonal-maps-examples|직교사상의 예와 반례]]의 (1)의 반사의 행렬이다. 또 $s_{e_0} = J$이다.
4. (반사의 곱) $\Lambda \in \operatorname{O}(1, n)$이라 하자.
   - (i) $\Lambda$는 반사 $n + 1$개 이하의 곱이다.
   - (ii) $\Lambda e_0 = e_0$이면 $\Lambda$는 $n$개 이하의 반사 $s_{(0, \mathbf{e})}$의 곱이다. 여기서 $\mathbf{e}$는 $\mathbb{R}^n$의 단위벡터이다.
   - (iii) $\Lambda \in \operatorname{O}^{+}(1, n)$이면 $\Lambda$는 공간꼴 벡터에 대한 반사 $n + 1$개 이하의 곱이다.
5. (홀짝) $\Lambda$가 공간꼴 벡터에 대한 반사 $a$개와 시간꼴 벡터에 대한 반사 $b$개를 어떤 순서로 곱한 것이면 $\det \Lambda = (-1)^{a+b}$이고 $\sigma(\Lambda) = (-1)^b$이다. 따라서 $\Lambda \in \operatorname{SO}^{+}(1, n)$인 것은 정확히 $a$와 $b$가 모두 짝수일 때이다.
6. (더 줄일 수 없다) $-I_{n+1} = s_{e_0}s_{e_1} \cdots s_{e_n}$이고, $-I_{n+1}$은 반사 $n$개 이하의 곱이 아니다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$, the matrix $J = \operatorname{diag}(-1, 1, \dots, 1)$ and the standard basis $e_0, \dots, e_n$ are those of Minkowski space. The types of vectors are as for causal vectors, $w^{\perp}$ is as for subspaces of Minkowski space, $\operatorname{O}(1, n)$ and $\operatorname{diag}(1, Q)$ are as in the definition of the Lorentz group, and $\operatorname{O}^{+}(1, n)$, $\operatorname{SO}^{+}(1, n)$ and the sign $\sigma$ of the first entry are as for orthochronous Lorentz transformations.

**Reflections.** If $w \in \mathbb{R}^{1+n}$ and $q(w) \ne 0$, the $(n+1) \times (n+1)$ real matrix $s_w$ with
$$
s_w x = x - \frac{2\eta(x, w)}{q(w)}\,w
$$
for all $x$ is called the **reflection** with respect to $w$. Since the right-hand side is linear in $x$, there is exactly one such matrix. There is no reflection with respect to a lightlike vector. A product of $k$ reflections means $I_{n+1}$ if $k = 0$.

1. (Basic properties) Let $q(w) \ne 0$. Then $s_w \in \operatorname{O}(1, n)$, $s_w s_w = I_{n+1}$ and $\det s_w = -1$. We have $s_w w = -w$, and $s_w x = x$ if and only if $x \in w^{\perp}$. If $c \ne 0$ is a real number, $s_{cw} = s_w$. If $w$ is spacelike, $\sigma(s_w) = 1$; if $w$ is timelike, $\sigma(s_w) = -1$.
2. (Reflections exchanging two vectors) Let $x \ne y$ and $q(x) = q(y)$. There is a reflection $s_w$ with $s_w x = y$ if and only if $q(x - y) \ne 0$. In that case $s_{x-y}$ is the only one, and $s_{x-y}y = x$.
3. (Reflections of space) If $\mathbf{e} \in \mathbb{R}^n$ is a unit vector, then $s_{(0, \mathbf{e})} = \operatorname{diag}(1, [H_{\mathbf{e}}])$, where $[H_{\mathbf{e}}]$ is the matrix of the reflection in (1) of examples of orthogonal maps. Moreover $s_{e_0} = J$.
4. (Products of reflections) Let $\Lambda \in \operatorname{O}(1, n)$.
   - (i) $\Lambda$ is a product of at most $n + 1$ reflections.
   - (ii) If $\Lambda e_0 = e_0$, then $\Lambda$ is a product of at most $n$ reflections $s_{(0, \mathbf{e})}$, where the $\mathbf{e}$ are unit vectors in $\mathbb{R}^n$.
   - (iii) If $\Lambda \in \operatorname{O}^{+}(1, n)$, then $\Lambda$ is a product of at most $n + 1$ reflections with respect to spacelike vectors.
5. (Parity) If $\Lambda$ is the product, in some order, of $a$ reflections with respect to spacelike vectors and $b$ reflections with respect to timelike vectors, then $\det \Lambda = (-1)^{a+b}$ and $\sigma(\Lambda) = (-1)^b$. Hence $\Lambda \in \operatorname{SO}^{+}(1, n)$ if and only if $a$ and $b$ are both even.
6. (The number cannot be lowered) $-I_{n+1} = s_{e_0}s_{e_1} \cdots s_{e_n}$, and $-I_{n+1}$ is not a product of $n$ or fewer reflections.
:::

## 직관

유클리드 공간의 반사는 거울 하나에 비추는 일입니다. 거울에 수직인 벡터는 뒤집히고 거울 안의 벡터는 그대로입니다. 여기서도 식은 같고 내적만 $\eta$로 바뀝니다. $w$가 공간꼴이면 $w$의 방향을 공간의 축으로 하는 유사정규직교 기저를 잡아 그 축 하나만 뒤집는 것이고, $w$가 시간꼴이면 $w$의 방향을 시간의 축으로 잡아 그 축만 뒤집는 것입니다.

빛꼴 벡터는 자기 자신과 직교하므로 거울에 수직이면서 거울 안에 있습니다. 뒤집어야 할지 그대로 두어야 할지 정할 수 없고, 식에서는 분모가 $0$이 됩니다.

반사로 로런츠 변환을 만드는 방법은 어긋난 것을 하나씩 맞추는 것입니다. 먼저 시간 축 $e_0$이 간 자리를 반사 하나로 $e_0$에 되돌립니다. 그러면 남은 일은 공간에서만 일어나고, 그것은 이미 알고 있는 [[isometries-as-products-of-reflections|유클리드 공간의 반사]] $n$개 이하로 끝납니다. 걱정할 것은 되돌리는 데 쓸 벡터 $\Lambda e_0 - e_0$이 빛꼴이면 어떻게 하는가인데, 시간꼴 벡터에서 출발했기 때문에 그런 일은 생기지 않습니다.

## 증명

:::idea
$u = \Lambda e_0 \ne e_0$이면 $q(u - e_0) = 2(\Lambda_{0,0} - 1) \ne 0$이므로 반사 $s_{u - e_0}$이 $u$를 $e_0$으로 보낸다. 남은 변환은 $e_0$을 고정하므로 $\mathbb{R}^n$의 직교행렬이고, 그것은 반사 $n$개 이하의 곱이다.
:::

:::hint
$|\Lambda_{0,0}| \ge 1$이고 $\Lambda_{0,0} = 1$인 것은 $\Lambda e_0 = e_0$일 때뿐입니다.
:::

:::hint
(6)에서는 반사 $k$개의 곱이 그대로 두는 벡터가 얼마나 많은지 세어 보십시오.
:::

:::proof
"군의 ($k$)"는 [[lorentz-group|로런츠 군]], "방향의 ($k$)"는 [[orthochronous-lorentz-group|시간 방향을 지키는 로런츠 변환]]의 번호이다.

**(1)의 증명.** $\alpha = 2\eta(x, w)/q(w)$라 하면 [[minkowski-form|민코프스키 공간]]의 (3)에 의해
$$
\begin{aligned}
q(s_w x) &= q(x) - 2\alpha\eta(x, w) + \alpha^2 q(w) \\
&= q(x)
\end{aligned}
$$
이므로 군의 (1)에 의해 $s_w \in \operatorname{O}(1, n)$이다. $s_w w = w - 2w = -w$이고, $s_w x = x$인 것은 정확히 $\eta(x, w) = 0$일 때이다. $s_w s_w x = s_w x - \alpha s_w w = x - \alpha w + \alpha w = x$이다. $w$를 $cw$로 바꾸면 분모와 분자에 모두 $c^2$이 곱해지므로 $s_{cw} = s_w$이다.

$s_w$의 첫 성분은 방향의 (1)에 의해
$$
\begin{aligned}
-\eta(e_0, s_w e_0) &= -\eta(e_0, e_0) + \frac{2\eta(e_0, w)^2}{q(w)} \\
&= 1 + \frac{2w_0^2}{q(w)}
\end{aligned}
$$
이다. $q(w) > 0$이면 양수이다. $q(w) < 0$이면 $q(w) = \lVert \mathbf{w} \rVert^2 - w_0^2$에서 이 수는 $(\lVert \mathbf{w} \rVert^2 + w_0^2)/q(w)$이므로 음수이다.

행렬식을 구한다. $w$가 공간꼴이거나 시간꼴이므로 $\mathbb{R}w$도 그렇고, [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 (1)과 (3)의 (i)에 의해 $w$와 $w^{\perp}$의 기저 $g_1, \dots, g_n$을 합친 것은 $\mathbb{R}^{1+n}$의 기저이다. $w, g_1, \dots, g_n$을 열로 하는 행렬을 $G$라 하면 $s_w G$는 $G$의 첫 열에 $-1$을 곱한 것, 곧 $G\operatorname{diag}(-1, I_n)$이다. $\det G \ne 0$이므로 [[determinant-of-product|행렬식의 곱]]에 의해 $\det s_w = -1$이다.

**(2)의 증명.** $q(x - y) \ne 0$이라 하자. $q(x) = q(y)$이므로 민코프스키 공간의 (3)에 의해 $q(x - y) = 2q(x) - 2\eta(x, y) = 2\eta(x, x - y)$이다. 따라서 $s_{x-y}x = x - (x - y) = y$이고, $s_{x-y}$를 한 번 더 곱하면 $s_{x-y}y = x$이다.

거꾸로 $s_w x = y$인 반사가 있다고 하자. $x - y$는 $w$의 실수배이고 $x \ne y$이므로 $x - y = cw$($c \ne 0$)이다. 따라서 $q(x - y) = c^2q(w) \ne 0$이고, (1)에 의해 $s_w = s_{cw} = s_{x-y}$이다.

**(3)의 증명.** $w = (0, \mathbf{e})$이면 $q(w) = 1$이고 $\eta(x, w) = \langle \mathbf{x}, \mathbf{e} \rangle$이므로 $s_w x = (x_0, \mathbf{x} - 2\langle \mathbf{x}, \mathbf{e} \rangle\mathbf{e}) = (x_0, H_{\mathbf{e}}\mathbf{x})$이다. $\eta(x, e_0) = -x_0$이고 $q(e_0) = -1$이므로 $s_{e_0}x = x - 2x_0e_0 = Jx$이다.

**(4)의 증명.** (ii) $\Lambda e_0 = e_0$이면 군의 (6)에 의해 $\Lambda = \operatorname{diag}(1, Q)$인 [[rotation-group|직교군]]의 원소 $Q \in \operatorname{O}(n)$이 있다. $\mathbf{x}$에서의 값이 $Q\mathbf{x}$인 강체 운동은 $\mathbf{0}$을 고정하므로, [[isometries-as-products-of-reflections|초평면에 대한 반사와 강체 운동]]의 (6)의 (ii)에 의해 $\mathbf{0}$을 지나는 초평면에 대한 반사 $n$개 이하의 곱이다. 같은 항목의 (1)에 의해 그런 반사는 단위벡터 $\mathbf{e}$의 $H_{\mathbf{e}}$이다. 따라서 $Q$는 $n$개 이하의 $[H_{\mathbf{e}}]$의 곱이다. 군의 (6)에 의해 $Q$에서의 값이 $\operatorname{diag}(1, Q)$인 함수는 준동형이므로, (3)에 의해 $\Lambda$는 $n$개 이하의 $s_{(0, \mathbf{e})}$의 곱이다.

(i) $u = \Lambda e_0$이라 하자. $u = e_0$이면 (ii)에서 나온다. $u \ne e_0$이라 하자. $q(u) = q(e_0) = -1$이고 $\eta(u, e_0) = -\Lambda_{0,0}$이므로
$$
q(u - e_0) = -2 + 2\Lambda_{0,0}
$$
이다. 방향의 (1)에 의해 $|\Lambda_{0,0}| \ge 1$이고, $\Lambda_{0,0} = 1$이면 $u = e_0$이거나 $u = -e_0$인데 뒤의 것은 첫 성분이 $-1$이므로 $u = e_0$이 되어 가정에 어긋난다. 따라서 $\Lambda_{0,0} > 1$이거나 $\Lambda_{0,0} \le -1$이고, 어느 쪽이든 $q(u - e_0) \ne 0$이다. $w = u - e_0$이라 하면 (2)에 의해 $s_w\Lambda e_0 = s_w u = e_0$이므로 (ii)에 의해 $s_w\Lambda$는 반사 $n$개 이하의 곱이다. $s_ws_w = I_{n+1}$이므로 $\Lambda = s_w(s_w\Lambda)$는 반사 $n + 1$개 이하의 곱이다.

(iii) (i)의 증명에서 $\Lambda_{0,0} > 0$이면 $u = e_0$이거나 $\Lambda_{0,0} > 1$이고, 뒤의 경우 $q(w) > 0$이므로 $w$는 공간꼴이다. (ii)의 $(0, \mathbf{e})$도 공간꼴이다.

**(5)의 증명.** $\det$과 $\sigma$는 준동형이므로([[determinant-of-product|행렬식의 곱]], 방향의 (3)) (1)에서 나온다. $(-1)^b = 1$이고 $(-1)^{a+b} = 1$인 것은 정확히 $a$와 $b$가 모두 짝수일 때이다.

**(6)의 증명.** $s_{e_0} = J$는 시간 성분의 부호를, $j \ge 1$인 $s_{e_j}$는 $j$번째 공간 성분의 부호를 바꾸므로 모두 곱하면 $-I_{n+1}$이다. $k \le n$이고 $\Lambda = s_{w_1} \cdots s_{w_k}$라 하자. $w_1, \dots, w_k$가 생성하는 부분공간을 $W$라 하면 $\dim W \le k$이므로 시간꼴·빛꼴·공간꼴 부분공간의 (1)에 의해 $\dim W^{\perp} \ge n + 1 - k \ge 1$이다. (1)에 의해 $W^{\perp}$의 원소는 모든 $s_{w_i}$가 고정하므로 $\Lambda$가 고정하고, 따라서 $\Lambda x = x$인 $x \ne 0$이 있다. $-I_{n+1}$에는 그런 $x$가 없다.
:::

## 예시와 반례

:::example[부스트 하나를 반사 둘로 쓰기]
$n = 1$에서 $\Lambda = \frac{1}{4}\begin{pmatrix} 5 & 3 \\ 3 & 5 \end{pmatrix}$라 합시다. 신속도가 $\ln 2$인 부스트입니다. $\Lambda e_0 - e_0 = \frac{1}{4}(1, 3)$이므로 $w = (1, 3)$으로 잡으면 $q(w) = 8$이고
$$
s_w = \frac{1}{4}\begin{pmatrix} 5 & -3 \\ 3 & -5 \end{pmatrix}
$$
입니다. $s_w\Lambda = \operatorname{diag}(1, -1) = s_{e_1}$이므로 $\Lambda = s_ws_{e_1}$입니다. 두 반사가 모두 공간꼴 벡터에 대한 것이므로 (5)에서 $a = 2$, $b = 0$입니다.
:::

:::example[같은 부스트를 시간꼴 반사 둘로 쓰기]
앞의 $\Lambda$는 $w' = \Lambda e_0 + e_0 = \frac{1}{4}(9, 3)$을 써서 $s_{w'}s_{e_0}$으로도 쓰입니다. $s_{e_0}e_0 = -e_0$이고, $q(-e_0) = q(\Lambda e_0)$이므로 (2)에 의해 $s_{w'}$은 $-e_0$을 $\Lambda e_0$으로 보냅니다. 이번에는 $a = 0$, $b = 2$입니다. 반사의 곱으로 쓰는 방법은 한 가지가 아니지만 $a$와 $b$의 홀짝은 변하지 않습니다.
:::

:::counterexample[차가 빛꼴이면 반사 하나로 옮길 수 없다]
$n = 2$에서 $x = (0, 1, 0)$, $y = (1, 1, 1)$이면 $q(x) = q(y) = 1$이지만 $x - y = (-1, 0, -1)$은 빛꼴입니다. (2)에 의해 $x$를 $y$로 보내는 반사는 없습니다. 반사를 둘 쓰면 됩니다. $q(x + y) = 4$이므로 $s_{x+y}x = -y$이고, $s_y(-y) = y$입니다. 시간꼴 벡터 $x$, $y$에서는 $q(x) = q(y)$이고 $x \ne y$이면 차가 빛꼴이 되지 않습니다. $k = y - x$가 빛꼴이면 $q(y) = q(x) + 2\eta(x, k)$에서 $\eta(x, k) = 0$인데, 이것은 [[reversed-cauchy-schwarz-inequality|역 코시–슈바르츠 부등식]]의 (2)에 어긋납니다.
:::

:::counterexample[빛꼴 벡터를 두 배로 늘이는 반사는 없다]
$n = 1$에서 $k = (1, 1)$을 $2k$로 보내는 반사는 없습니다. 차 $-k$가 빛꼴이기 때문입니다. 그래도 신속도가 $\ln 2$인 부스트는 $k$를 $2k$로 보내고, 그 부스트는 반사 둘의 곱입니다. 반사 하나로 안 되는 일이 둘로는 됩니다.
:::

## 확인 질문

:::check[$n = 1$일 때 $\operatorname{O}(1, 1)$의 원소는 반사 몇 개의 곱인가?]
(4)에 의해 많아야 둘입니다. 행렬식이 $1$이면 반사의 수가 짝수이므로 $I_2$이거나 반사 둘의 곱이고, 행렬식이 $-1$이면 홀수이므로 반사 하나입니다. 따라서 $\operatorname{O}(1, 1)$에서 행렬식이 $-1$인 원소는 모두 반사입니다.
:::

:::check[(4)의 (iii)처럼 $\operatorname{O}^{+}(1, n)$에 들지 않는 변환을 시간꼴 벡터에 대한 반사만으로 쓸 수 있는가?]
언제나 되지는 않습니다. (5)에서 $a = 0$이면 $\det \Lambda = \sigma(\Lambda)$입니다. $\operatorname{diag}(-1, -1, 1, \dots, 1)$은 행렬식이 $1$이고 $\sigma$의 값이 $-1$이므로 공간꼴 벡터에 대한 반사가 적어도 하나 필요합니다.
:::
