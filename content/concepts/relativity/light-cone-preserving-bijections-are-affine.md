---
title: 빛원뿔을 지키는 전단사는 아핀이다
title_en: Bijections Preserving Light Cones Are Affine
aliases: [빛원뿔을 지키는 사상, 빛으로 이어짐을 지키는 전단사, light cone preserving map, null cone preserving bijection, bijections preserving lightlike relation]
kind: theorem
field: relativity
msc: ["83A05", "51B20"]
level: undergrad
summary: 공간의 차원이 2 이상일 때, 두 점이 빛으로 이어지는지를 두 방향으로 지키는 전단사는 가역행렬을 곱하고 평행이동하는 사상이다. 연속이라고 가정하지 않아도 연속이 따라 나온다. 공간의 차원이 1이면 거짓이다.
requires: [minkowski-form, causal-vectors, reversed-cauchy-schwarz-inequality, subspaces-of-minkowski-space, causal-order, lightlike-lines-and-hyperplanes, injective-surjective-bijective, linear-map, matrix-of-a-linear-map, invertible-matrix, isomorphism, linear-independence, linear-combination-and-span, standard-basis, rationals-are-dense, derivative-and-monotonicity, continuity-of-maps-into-rn]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "2.4절, Theorem 4 와 그 앞뒤의 설명, p.11–12"
    checked: original
    note: "Theorem 4 는 세 관계 가운데 어느 것이든 두 방향으로 지키는 전단사가 로런츠 변환과 확대의 합성이라는 것이고, 이 정리는 셋째 관계(간격이 0)를 지키는 전단사가 아핀이라는 데까지를 떼어 적은 것이다. 출처는 Theorem 4 를 증명하지 않고 Alexandrov 와 Borchers, Hegerfeld 의 문헌을 가리킨다. 이 항목의 증명은 이 사이트가 쓴 것이며 그 문헌들의 증명과 견주어 보지 않았다. 출처는 이중원뿔만 지킨다고 할 때에는 'no such obvious continuity input' 이라고 적는다. 이 항목의 증명도 연속을 쓰지 않는다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "5.2절, Theorem 5 와 그 앞의 설명, p.31"
    checked: original
    note: "같은 저자의 다른 글에 실린 같은 정리이고 번호가 다르다. 여기에서도 증명은 Alexandrov 와 Borchers, Hegerfeld 의 문헌에 맡긴다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n \ge 2$가 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식에서 정한 $q$는 [[minkowski-form|민코프스키 공간]], 빛꼴 벡터는 [[causal-vectors|시간꼴·빛꼴·공간꼴 벡터]]의 것이다. 관계 $\sim_0$은 [[causal-order|인과 순서와 시간 순서]]의 것이고, 곧 $x \sim_0 y$는 $q(y - x) = 0$이라는 뜻이다.

$f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$이 [[injective-surjective-bijective|전단사]]이고, 모든 $x, y \in \mathbb{R}^{1+n}$에서 $x \sim_0 y$인 것이 정확히 $f(x) \sim_0 f(y)$일 때라고 하자. $f$가 연속이라고는 가정하지 않는다.

1. (아핀) [[invertible-matrix|가역]]인 $(n+1) \times (n+1)$ 실행렬 $A$가 꼭 하나 있어서, 모든 $x \in \mathbb{R}^{1+n}$에서
   $$
   f(x) = Ax + f(0)
   $$
   이다. 특히 $f$는 연속이다.
2. (빛꼴을 빛꼴로) (1)의 $A$에 대하여, $k \in \mathbb{R}^{1+n}$이 빛꼴인 것은 정확히 $Ak$가 빛꼴일 때이다.
:::

:::english
Let $n \ge 2$ be a natural number. The function $q$ defined by the Minkowski form on $\mathbb{R}^{1+n}$ is that of Minkowski space, and lightlike vectors are those of timelike, lightlike and spacelike vectors. The relation $\sim_0$ is that of the entry on causal and chronological order, that is, $x \sim_0 y$ means $q(y - x) = 0$.

Let $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$ be a bijection such that, for all $x, y \in \mathbb{R}^{1+n}$, $x \sim_0 y$ if and only if $f(x) \sim_0 f(y)$. We do not assume that $f$ is continuous.

1. (Affine) There is exactly one invertible $(n+1) \times (n+1)$ real matrix $A$ such that
   $$
   f(x) = Ax + f(0)
   $$
   for all $x \in \mathbb{R}^{1+n}$. In particular $f$ is continuous.
2. (Lightlike to lightlike) For the matrix $A$ in (1), a vector $k \in \mathbb{R}^{1+n}$ is lightlike if and only if $Ak$ is lightlike.
:::

## 직관

가정은 아주 약해 보입니다. 두 점이 빛으로 이어지는지 아닌지, 예와 아니요만 지킨다고 했습니다. 거리도, 시간도, 직선도, 연속도 말하지 않았습니다. 그런데도 결론은 일차식입니다.

까닭은 앞의 [[lightlike-lines-and-hyperplanes|빛꼴 직선과 빛꼴 초평면]]에 있습니다. 예와 아니요만으로 빛꼴 직선과 평행을 알아볼 수 있으므로, $f$는 빛꼴 직선을 빛꼴 직선으로, 평행한 것을 평행한 것으로 옮깁니다. 그러면 변이 빛꼴인 평행사변형은 평행사변형으로 갑니다. 평행사변형을 지키는 것은 벡터의 덧셈을 지키는 것입니다.

덧셈에서 곧바로 나오는 것은 유리수배를 지킨다는 것까지입니다. 실수배까지 얻으려면 한 직선 위에서 눈금이 뒤섞이지 않는다는 것을 따로 보여야 합니다. 이것을 보장하는 것이 시간꼴과 공간꼴의 구별입니다. 빛꼴 방향으로 앞으로 가면 시간꼴이 되고 뒤로 가면 공간꼴이 되는 벡터가 있으므로, $f$는 앞과 뒤를 섞을 수 없습니다. 앞뒤를 지키면서 덧셈을 지키는 눈금은 고르게 늘어난 눈금뿐입니다.

공간이 1차원이면 빛꼴 방향이 둘뿐이라 평행사변형이 한 종류밖에 없습니다. 방향이 셋 이상이어야 서로 다른 평행사변형이 눈금을 맞추어 줍니다.

## 증명

:::idea
$\sim_0$만으로 적은 말은 $f$가 모두 지킨다. 빛꼴 직선과 $H(\ell)$, 평행이 그런 말이다. 변이 빛꼴 직선에 놓인 평행사변형의 상이 평행사변형이므로, 빛꼴 벡터 $k$에 대한 차 $f(x + sk) - f(x)$는 $k$와 평행하지 않은 빛꼴 방향으로 $x$를 옮겨도 그대로이다. $n \ge 2$이면 그런 방향이 전체를 생성하므로 이 차는 $x$와 무관하고 $f - f(0)$은 덧셈을 지킨다. 시간꼴 벡터를 시간꼴로 보낸다는 것에서 빛꼴 직선 위의 눈금이 순증가함을 얻고, 덧셈을 지키는 순증가함수가 일차함수임을 써서 마친다.
:::

:::hint
빛꼴 벡터 $k$, $l$이 평행하지 않을 때 네 점 $x$, $x + sk$, $x + tl$, $x + sk + tl$의 상은 어떤 사각형을 이룰까요?
:::

:::hint
$k$와 평행하지 않은 빛꼴 벡터만으로 $\mathbb{R}^{1+n}$을 생성할 수 있을까요? $n = 1$이면 왜 안 될까요?
:::

:::hint
$g(sk) = \varphi(s) g(k)$로 적고, $sk + l$이 시간꼴인 $s$가 어떤 것인지 살펴보세요.
:::

:::proof
"직선의 ($k$)"는 [[lightlike-lines-and-hyperplanes|빛꼴 직선과 빛꼴 초평면]], "부분공간의 ($k$)"는 [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 번호이다. $f$의 역함수도 $\sim_0$을 두 방향으로 지키는 전단사이다.

**① 빛꼴 직선을 빛꼴 직선으로.** $\ell$이 빛꼴 직선이고 $x$, $y$가 $\ell$의 서로 다른 두 점이라 하자. 직선의 (1)에 의해 $x \sim_0 y$이고 $\ell$은 $z \sim_0 x$이고 $z \sim_0 y$인 $z$ 전체의 집합이다. $f$는 $\sim_0$을 두 방향으로 지키고 전사이므로
$$
\begin{aligned}
f(\ell) = \{&w \in \mathbb{R}^{1+n} : \\
&w \sim_0 f(x) \text{이고 } w \sim_0 f(y)\}
\end{aligned}
$$
이다. $f$는 단사이므로 $f(x) \ne f(y)$이고 $f(x) \sim_0 f(y)$이므로, 직선의 (1)에 의해 $f(\ell)$은 $f(x)$와 $f(y)$를 지나는 빛꼴 직선이다.

**② 평행을 지킨다.** $H(\ell)$은 $\ell$과 $\sim_0$만으로 정해졌고 $f$는 전단사이므로 $f(H(\ell)) = H(f(\ell))$이다. $\ell$, $m$이 빛꼴 직선이면, $f$가 전단사이므로 $H(\ell) = H(m)$인 것은 정확히 $H(f(\ell)) = H(f(m))$일 때이고, $H(\ell) \cap H(m) = \emptyset$인 것은 정확히 $H(f(\ell)) \cap H(f(m)) = \emptyset$일 때이다. 직선의 (3)에 의해 $\ell$과 $m$이 평행한 것은 정확히 $f(\ell)$과 $f(m)$이 평행할 때이다.

**③ 평행사변형을 지킨다.** $k$, $l$이 평행하지 않은 빛꼴 벡터이고 $x \in \mathbb{R}^{1+n}$이며 $s$, $t$가 실수일 때
$$
\begin{aligned}
&f(x + tl + sk) - f(x + tl) \\
&\quad = f(x + sk) - f(x)
\end{aligned}
$$
임을 보이자. $s = 0$이면 양쪽이 $0$이고 $t = 0$이면 양쪽이 같은 식이다. $s \ne 0$이고 $t \ne 0$이라 하자.
$$
\begin{aligned}
u &= f(x + sk) - f(x), \\
u' &= f(x + tl + sk) - f(x + tl), \\
w &= f(x + tl) - f(x), \\
w' &= f(x + sk + tl) - f(x + sk)
\end{aligned}
$$
로 두자. ①에 의해 $u$, $u'$, $w$, $w'$은 빛꼴이고 차례로 직선 $x + \mathbb{R}k$, $x + tl + \mathbb{R}k$, $x + \mathbb{R}l$, $x + sk + \mathbb{R}l$의 상의 방향 벡터이다. ②에 의해 $u$와 $u'$은 평행하고, $w$와 $w'$은 평행하며, $u$와 $w$는 평행하지 않다. 따라서 $u' = \alpha u$, $w' = \beta w$인 실수 $\alpha$, $\beta$가 있다. $u + w'$과 $w + u'$은 둘 다 $f(x + sk + tl) - f(x)$이므로
$$
(1 - \alpha)u = (1 - \beta)w
$$
이다. $u$와 $w$는 평행하지 않으므로 [[linear-independence|일차독립]]이고, $\alpha = \beta = 1$이다. 따라서 $u' = u$이다.

**④ $f - f(0)$은 덧셈을 지킨다.** $k$가 빛꼴 벡터라 하자. $k$와 평행하지 않은 빛꼴 벡터들이 $\mathbb{R}^{1+n}$을 [[linear-combination-and-span|생성한다]]는 것을 보이자. $2n$개의 빛꼴 벡터 $e_0 + e_j$, $e_0 - e_j$($1 \le j \le n$)는 어느 둘도 평행하지 않다. 시간 성분이 모두 $1$이므로 평행하면 같아야 하기 때문이다. 따라서 이 가운데 $k$와 평행한 것은 많아야 하나이다. 하나도 없으면 $e_0 = \frac{1}{2}\bigl((e_0 + e_1) + (e_0 - e_1)\bigr)$이고 모든 $j$에서 $e_j = (e_0 + e_j) - e_0$이므로 이 벡터들은 [[standard-basis|표준기저]]를, 따라서 전체를 생성한다. $k$와 평행한 것이 $e_0 + \varepsilon e_i$($\varepsilon$은 $1$이거나 $-1$) 하나라 하자. $n \ge 2$이므로 $j \ne i$인 $j \in \{1, \dots, n\}$이 있고, 그런 $j$마다 $e_0 + e_j$와 $e_0 - e_j$에서 $e_0$과 $e_j$를 얻는다. $e_0 - \varepsilon e_i$에서 $e_0$을 빼면 $-\varepsilon e_i$를 얻는다. 따라서 이때도 $k$와 평행하지 않은 빛꼴 벡터들이 전체를 생성한다.

$x, y \in \mathbb{R}^{1+n}$이고 $s$가 실수라 하자. 방금 본 것에 의해 $y - x = t_1 l_1 + \cdots + t_r l_r$인 실수 $t_1, \dots, t_r$과 $k$와 평행하지 않은 빛꼴 벡터 $l_1, \dots, l_r$이 있다. $x$에서 시작해 $t_1 l_1$부터 $t_r l_r$까지 차례로 더하며 ③을 쓰면 $f(x + sk) - f(x) = f(y + sk) - f(y)$이다. 곧 이 차는 $x$와 무관하다. $g(x) = f(x) - f(0)$으로 두면 $g(0) = 0$이고, $x = 0$일 때와 견주어 모든 $y$에서
$$
g(y + sk) = g(y) + g(sk)
$$
이다. 빛꼴 벡터들은 전체를 생성하므로 임의의 $v \in \mathbb{R}^{1+n}$은 빛꼴 벡터 $k_i$와 실수 $s_i$로 $v = s_1 k_1 + \cdots + s_r k_r$로 쓰인다. 위의 식을 되풀이해 쓰면
$$
\begin{aligned}
g(y + v) &= g(y) + g(s_1 k_1) \\
&\quad + \cdots + g(s_r k_r)
\end{aligned}
$$
이고, $y = 0$으로 두면 $g(v) = g(s_1 k_1) + \cdots + g(s_r k_r)$이다. 따라서 모든 $y$, $v$에서 $g(y + v) = g(y) + g(v)$이다.

**⑤ 빛꼴 직선 위의 눈금.** $g$는 전단사이고 $g(y) - g(x) = f(y) - f(x)$이므로 $\sim_0$을 두 방향으로 지킨다. 따라서 ①과 ②를 $g$에 쓸 수 있다. $k$가 빛꼴이면 $g(\mathbb{R}k)$는 $g(0) = 0$과 $g(k)$를 지나는 빛꼴 직선 $\mathbb{R}g(k)$이고 $g(k)$는 빛꼴이다. 그러므로 실수 $s$마다 $g(sk) = \varphi_k(s)\,g(k)$인 실수 $\varphi_k(s)$가 꼭 하나 있다. $g$가 덧셈을 지키므로 모든 실수 $s$, $t$에서 $\varphi_k(s + t) = \varphi_k(s) + \varphi_k(t)$이고, $\varphi_k(1) = 1$이다.

**⑥ 시간꼴을 시간꼴로.** $k$가 빛꼴이면 직선의 (2)에 의해 $H(\mathbb{R}k) = k^{\perp}$이고 $H(\mathbb{R}g(k)) = g(k)^{\perp}$이므로 ②에 의해 $g(k^{\perp}) = g(k)^{\perp}$이다. $w$가 시간꼴이라 하자. $w \ne 0$이므로 $g(w) \ne 0$이다. $g(w)$가 시간꼴이 아니라면 $n \ge 2$이므로 부분공간의 (7)에 의해 $g(w) \in (k')^{\perp}$인 빛꼴 벡터 $k'$이 있다. $g$는 전사이고 $0 \sim_0 k'$이므로 $k' = g(k)$인 $k$가 있고 $k \ne 0$, $0 \sim_0 k$, 곧 $k$는 빛꼴이다. 그러면 $g(w) \in g(k)^{\perp} = g(k^{\perp})$이고 $g$는 단사이므로 $w \in k^{\perp}$이다. 이것은 부분공간의 (7)에 어긋난다. 따라서 $g(w)$는 시간꼴이다.

**⑦ 눈금은 고르다.** $k$가 빛꼴이라 하자. $k$와 평행하지 않은 빛꼴 벡터 $l$을 잡으면 직선의 (4)에 의해 $\eta(k, l) \ne 0$이고, 필요하면 $l$을 $-l$로 바꾸어 $\eta(k, l) < 0$이라 해도 된다. $s > 0$이면 직선의 (4)에 의해 $sk + l$은 시간꼴이므로 ⑥에 의해 $g(sk + l) = \varphi_k(s)g(k) + g(l)$도 시간꼴이다. $g(k)$와 $g(l)$은 빛꼴이므로
$$
\begin{aligned}
q(g(sk + l)) &= 2\varphi_k(s)\,\eta(g(k), g(l)) \\
&< 0
\end{aligned}
$$
이다. $s = 1$이면 $\varphi_k(1) = 1$이므로 $\eta(g(k), g(l)) < 0$이다. 따라서 모든 $s > 0$에서 $\varphi_k(s) > 0$이다. $s < t$이면 $\varphi_k(t) - \varphi_k(s) = \varphi_k(t - s) > 0$이므로 $\varphi_k$는 [[derivative-and-monotonicity|순증가]]이다.

$\varphi_k$가 덧셈을 지키므로 $\varphi_k(0) = 0$, $\varphi_k(-s) = -\varphi_k(s)$이고, $m$이 자연수이면 $\varphi_k(ms) = m\varphi_k(s)$이다. 따라서 $p$가 정수이고 $m$이 자연수이면 $m\varphi_k\bigl(\frac{p}{m}\bigr) = \varphi_k(p) = p$이다. 곧 모든 유리수 $r$에서 $\varphi_k(r) = r$이다. $s$가 실수이고 $\varphi_k(s) < s$라면 [[rationals-are-dense|유리수의 조밀성]]의 (2)에 의해 $\varphi_k(s) < r < s$인 유리수 $r$이 있는데, $\varphi_k$가 순증가이므로 $r = \varphi_k(r) < \varphi_k(s)$가 되어 어긋난다. $s < \varphi_k(s)$라면 $s < r < \varphi_k(s)$인 유리수 $r$에서 $\varphi_k(s) < \varphi_k(r) = r$이 되어 어긋난다. 따라서 모든 실수 $s$에서 $\varphi_k(s) = s$이다.

**⑧ 마무리.** ⑦에 의해 $k$가 빛꼴이면 모든 실수 $s$에서 $g(sk) = s\,g(k)$이다. $v = s_1 k_1 + \cdots + s_r k_r$($k_i$는 빛꼴)이고 $c$가 실수이면
$$
\begin{aligned}
g(cv) &= g(cs_1 k_1) + \cdots + g(cs_r k_r) \\
&= cs_1\,g(k_1) + \cdots + cs_r\,g(k_r) \\
&= c\,g(v)
\end{aligned}
$$
이다. 따라서 $g$는 [[linear-map|선형사상]]이다. $A$를 $g$의 [[matrix-of-a-linear-map|행렬]]이라 하면 모든 $x$에서 $g(x) = Ax$이고, $g$는 전단사이므로 [[isomorphism|동형사상]]이며 [[invertible-matrix|가역행렬과 역행렬]]의 (2)에 의해 $A$는 가역이다. $f(x) = g(x) + f(0) = Ax + f(0)$이다. 이런 $A$는 하나뿐이다. $Bx + f(0) = f(x)$이면 모든 $x$에서 $Bx = Ax$이므로 $B = A$이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3), (4)에 의해 $f$는 연속이다.

**(2)의 증명.** $k$가 빛꼴인 것은 정확히 $k \ne 0$이고 $0 \sim_0 k$일 때이다. $g$는 단사이고 $g(0) = 0$이며 $\sim_0$을 두 방향으로 지키므로, 이것은 정확히 $g(k) \ne 0$이고 $0 \sim_0 g(k)$일 때, 곧 $Ak$가 빛꼴일 때이다.
:::

## 예시와 반례

:::example[점 네 개의 상으로 행렬 읽기]
$n = 2$이고 $f$가 가정을 만족하며 $f(0) = (1, 0, 0)$, $f(1, 1, 0) = (3, 2, 0)$, $f(1, -1, 0) = (3, -2, 0)$, $f(1, 0, 1) = (3, 0, 2)$라고 합시다. $g = f - f(0)$은 선형이고 빛꼴 벡터 $(1, 1, 0)$, $(1, -1, 0)$, $(1, 0, 1)$을 두 배로 보냅니다. 이 셋은 기저이므로 $A = 2I_3$이고 $f(x) = 2x + (1, 0, 0)$입니다. 점 네 개의 상만으로 모든 점의 상이 정해졌습니다.
:::

:::example[시간 좌표와 공간 좌표를 맞바꾸는 행렬]
$n = 2$에서 $x$에 $(x_1, x_0, x_2)$를 대응시키는 사상은 가역행렬을 곱하는 것이지만 가정을 만족하지 않습니다. 빛꼴 벡터 $(1, 0, 1)$이 $(0, 1, 1)$로 가고 $q((0, 1, 1)) = 2$이기 때문입니다. $n = 1$이라면 $(x_1, x_0)$은 $q$의 부호만 바꾸므로 $\sim_0$을 지킵니다. 이 사상은 시간꼴과 공간꼴을 맞바꿉니다. 증명의 ⑥이 $n \ge 2$를 쓰는 까닭이 여기에 있습니다.
:::

:::counterexample[공간이 1차원이면 거짓이다]
$n = 1$에서 $s = x_0 + x_1$, $t = x_0 - x_1$로 두면 $q(x) = -st$입니다. 그래서 두 점이 빛으로 이어지는 것은 정확히 $s$가 같거나 $t$가 같을 때입니다. $s$를 $s^3$으로 바꾸고 $t$를 그대로 두는 사상은 전단사이고 $\sim_0$을 두 방향으로 지키지만 아핀이 아닙니다. $k = (1, 1)$은 $s = 2$, $t = 0$이므로 $s = 8$, $t = 0$인 $4k$로 가고, $2k$는 $s = 64$, $t = 0$인 $32k$로 갑니다.

①, ②, ③은 이 사상에서도 성립합니다. 무너지는 것은 ④입니다. $k$와 평행하지 않은 빛꼴 방향이 $(1, -1)$ 하나뿐이라 전체를 생성하지 못합니다.
:::

:::counterexample[한 방향으로만 지키는 사상]
모든 점을 한 점으로 보내는 상수함수는 $x \sim_0 y$이면 $f(x) \sim_0 f(y)$라는 것을 만족합니다. 가역인 행렬로 쓸 수 없지만 전단사가 아니므로 정리에 어긋나지 않습니다. 전단사라는 가정은 ①에서 상이 직선 전체라는 것을 얻는 데(전사)와 두 점의 상이 다르다는 데(단사) 쓰였습니다.
:::

## 확인 질문

:::check[증명에서 $f$가 덧셈을 지킨다는 것만으로 선형이라고 하지 않은 까닭은?]
덧셈을 지키는 함수가 유리수배를 지킨다는 것은 바로 나오지만, 실수배까지 지킨다는 것은 더 근거가 필요합니다. 그래서 ⑦에서 $\varphi_k$가 순증가라는 것을 따로 보였습니다. 순증가라는 것은 시간꼴 벡터를 시간꼴 벡터로 보낸다는 ⑥에서 나왔습니다.
:::

:::check[$n \ge 2$라는 가정은 증명의 어디에서 쓰였을까?]
두 곳입니다. ④에서 $k$와 평행하지 않은 빛꼴 벡터들이 전체를 생성한다는 데에 쓰였고, ⑥에서 시간꼴이 아닌 벡터마다 그것과 직교하는 빛꼴 벡터가 있다는 데에 쓰였습니다. $n = 1$이면 $(0, 1)$과 직교하는 빛꼴 벡터가 없습니다.
:::
