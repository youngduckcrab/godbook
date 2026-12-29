---
title: 두 생성원이 생성하는 부분군과 기하 표현
title_en: Two Generators in the Geometric Representation
aliases: [두 생성원의 부분군, 계수 이인 부분군, 번갈은 낱말, 사인의 비, dihedral subgroup of a Coxeter group, rank two subgroup, alternating words]
kind: lemma
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "콕세터 계의 두 생성원이 생성하는 부분군의 원소를 번갈은 곱으로 모두 적고 낱말의 길이를 구한다. 번갈은 곱이 단순근을 보내는 곳을 사인의 비로 적어, 글자 수가 성분보다 적으면 계수가 모두 0 이상임을 보인다. 성분이 홀수이면 두 생성원이 서로 켤레라는 것도 얻는다."
requires: [set, mathematical-induction, even-and-odd, real-number-arithmetic, order-properties-of-reals, group, laws-of-exponents, order-of-an-element, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, subgroup-generated-by-a-subset, finite-product-in-a-group, word-length-and-half-planes, cosine-and-sine, definition-of-pi, trigonometric-addition-formulas, periodicity-of-trigonometric-functions, trigonometric-values-and-pi-estimates, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix]
proof: full
sources:
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, Corollary 1.4, p.11–12"
    checked: original
    note: "(3)의 원소의 목록과, 번갈은 곱이 서로 다르다는 것은 출처의 진술과 같다. 출처는 두 생성원의 곱의 위수에서 곧바로 나온다고만 적고, 이 항목은 부호 준동형과 거듭제곱의 지수를 써서 증명을 적는다. 출처의 길이는 군 전체의 생성원에 관한 것이고, (3)의 길이는 두 생성원만 쓴 낱말의 길이이다. (1)과 (2)의 사인의 비는 기하 표현이 충실하다는 것을 증명하는 데 쓰려고 둔 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 기하 표현과 충실성의 증명을 줄마다 다시 따지고 작은 군에서 부호와 길이를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계 $(W; s_1, \dots, s_n)$과 부호 준동형은 [[coxeter-system|콕세터 계]], 단순근 $\alpha_i$, 형식 $B$, 기하 표현 $\sigma$는 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]], 번갈은 곱 $\operatorname{alt}_q(g, h)$는 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 것이다. $W_{i,j} = \langle \{s_i, s_j\} \rangle$와 그 군에서 $s_i$, $s_j$에 관한 낱말의 길이 $\operatorname{wl}_{i,j}$는 [[word-length-and-half-planes|낱말의 길이와 반쪽들]]의 것이다.

$(W; s_1, \dots, s_n)$이 콕세터 행렬 $M$의 콕세터 계이고 $i \ne j$이며 $m = m(i, j)$라 하자. $m = \infty$일 때 "$q \le m$"과 "$q < m$"은 모든 정수 $q$에서 성립하는 것으로 읽는다. $0$ 이상인 정수 $q$에 대하여
$$
p_q = \begin{cases} \dfrac{\sin(q\pi / m)}{\sin(\pi / m)} & (m \text{이 유한}) \\ q & (m = \infty) \end{cases}
$$
로 둔다. 다음이 성립한다.

1. (사인의 비) $c = -B(\alpha_i, \alpha_j)$라 하면 $p_0 = 0$, $p_1 = 1$이고, $q \ge 1$이면 $p_{q+1} = 2c\,p_q - p_{q-1}$이다. $1 \le q < m$이면 $p_q > 0$이다. $m$이 유한하면 $p_{m-1} = 1$, $p_m = 0$이다.
2. (번갈은 곱과 단순근) $0$ 이상인 정수 $q$에 대하여, 두 글자 $s_i$, $s_j$가 번갈아 나오고 오른쪽 끝 글자가 $s_j$인 $q$개의 곱을 $u_q$라 하자. 곧 $q$가 짝수이면 $u_q = \operatorname{alt}_q(s_i, s_j)$, 홀수이면 $u_q = \operatorname{alt}_q(s_j, s_i)$이다. 그러면
   $$
   \begin{aligned}
   &\sigma(u_q)\alpha_i = \\
   &\begin{cases} p_{q+1}\alpha_i + p_q\alpha_j & (q \text{가 짝수}) \\ p_q\alpha_i + p_{q+1}\alpha_j & (q \text{가 홀수}) \end{cases}
   \end{aligned}
   $$
   이다. 따라서 $q < m$이면 $\sigma(u_q)\alpha_i$는 $\alpha_i$와 $\alpha_j$의 일차결합이고, 두 계수는 모두 $0$ 이상이며 적어도 하나는 양수이다.
3. ($W_{i,j}$의 원소)
   - (i) $W_{i,j}$의 모든 원소는 $0 \le q \le m$인 정수 $q$에 대한 $\operatorname{alt}_q(s_i, s_j)$이거나 $\operatorname{alt}_q(s_j, s_i)$이다.
   - (ii) $m$이 유한하면 $\operatorname{alt}_m(s_i, s_j) = \operatorname{alt}_m(s_j, s_i)$이고 $|W_{i,j}| = 2m$이다. 서로 다른 $2m$개의 원소는 $1$, $1 \le q \le m - 1$인 $\operatorname{alt}_q(s_i, s_j)$와 $\operatorname{alt}_q(s_j, s_i)$, 그리고 $\operatorname{alt}_m(s_i, s_j)$이다.
   - (iii) $m = \infty$이면 $1$과, $q \ge 1$인 $\operatorname{alt}_q(s_i, s_j)$, $\operatorname{alt}_q(s_j, s_i)$는 모두 서로 다르다. 특히 $W_{i,j}$는 무한군이다.
   - (iv) $0 \le q \le m$이면 $\operatorname{wl}_{i,j}(\operatorname{alt}_q(s_i, s_j)) = \operatorname{wl}_{i,j}(\operatorname{alt}_q(s_j, s_i)) = q$이다.
   - (v) $(W_{i,j}; s_i, s_j)$는 크기가 $2$이고 $(1, 2)$ 성분이 $m$인 콕세터 행렬의 콕세터 계이다.
4. (홀수와 짝수) $m$이 유한하다고 하자. $m$이 홀수이면 $w = \operatorname{alt}_{m-1}(s_i, s_j)$는 $w s_i w^{-1} = s_j$와 $\sigma(w)\alpha_i = \alpha_j$를 만족한다. $m$이 짝수이면 $w = \operatorname{alt}_{m-1}(s_j, s_i)$는 $w s_i w^{-1} = s_i$와 $\sigma(w)\alpha_i = \alpha_i$를 만족한다.
:::

:::english
Coxeter systems $(W; s_1, \dots, s_n)$ and their sign homomorphisms, the simple roots $\alpha_i$, the form $B$, the geometric representation $\sigma$, and the alternating products $\operatorname{alt}_q(g, h)$ are as in their entries. The subgroup $W_{i,j} = \langle \{s_i, s_j\} \rangle$ and the word length $\operatorname{wl}_{i,j}$ in it with respect to $s_i$, $s_j$ are as in the entry on word length and half-planes.

Let $(W; s_1, \dots, s_n)$ be a Coxeter system of a Coxeter matrix $M$, let $i \ne j$ and $m = m(i, j)$. If $m = \infty$, the conditions "$q \le m$" and "$q < m$" are read as holding for every integer $q$. For an integer $q \ge 0$ put $p_q = \sin(q\pi / m) / \sin(\pi / m)$ if $m$ is finite and $p_q = q$ if $m = \infty$. The following hold.

(1) (Ratios of sines) With $c = -B(\alpha_i, \alpha_j)$ we have $p_0 = 0$, $p_1 = 1$, and $p_{q+1} = 2c\,p_q - p_{q-1}$ for $q \ge 1$. If $1 \le q < m$ then $p_q > 0$. If $m$ is finite then $p_{m-1} = 1$ and $p_m = 0$.

(2) (Alternating products and a simple root) For an integer $q \ge 0$ let $u_q$ be the product of $q$ letters in which $s_i$ and $s_j$ alternate and whose rightmost letter is $s_j$; that is, $u_q = \operatorname{alt}_q(s_i, s_j)$ if $q$ is even and $u_q = \operatorname{alt}_q(s_j, s_i)$ if $q$ is odd. Then $\sigma(u_q)\alpha_i = p_{q+1}\alpha_i + p_q\alpha_j$ if $q$ is even, and $\sigma(u_q)\alpha_i = p_q\alpha_i + p_{q+1}\alpha_j$ if $q$ is odd. Hence, if $q < m$, then $\sigma(u_q)\alpha_i$ is a linear combination of $\alpha_i$ and $\alpha_j$ whose two coefficients are $\ge 0$, at least one of them being positive.

(3) (Elements of $W_{i,j}$) (i) Every element of $W_{i,j}$ is $\operatorname{alt}_q(s_i, s_j)$ or $\operatorname{alt}_q(s_j, s_i)$ for an integer $q$ with $0 \le q \le m$. (ii) If $m$ is finite, then $\operatorname{alt}_m(s_i, s_j) = \operatorname{alt}_m(s_j, s_i)$ and $|W_{i,j}| = 2m$. The $2m$ distinct elements are $1$, the $\operatorname{alt}_q(s_i, s_j)$ and $\operatorname{alt}_q(s_j, s_i)$ with $1 \le q \le m - 1$, and $\operatorname{alt}_m(s_i, s_j)$. (iii) If $m = \infty$, then $1$ and all $\operatorname{alt}_q(s_i, s_j)$, $\operatorname{alt}_q(s_j, s_i)$ with $q \ge 1$ are distinct. In particular $W_{i,j}$ is infinite. (iv) If $0 \le q \le m$, then $\operatorname{wl}_{i,j}(\operatorname{alt}_q(s_i, s_j)) = \operatorname{wl}_{i,j}(\operatorname{alt}_q(s_j, s_i)) = q$. (v) $(W_{i,j}; s_i, s_j)$ is a Coxeter system of the Coxeter matrix of size $2$ with $(1, 2)$ entry $m$.

(4) (Odd and even) Let $m$ be finite. If $m$ is odd, then $w = \operatorname{alt}_{m-1}(s_i, s_j)$ satisfies $w s_i w^{-1} = s_j$ and $\sigma(w)\alpha_i = \alpha_j$. If $m$ is even, then $w = \operatorname{alt}_{m-1}(s_j, s_i)$ satisfies $w s_i w^{-1} = s_i$ and $\sigma(w)\alpha_i = \alpha_i$.
:::

## 직관

거울이 두 장뿐이면 할 수 있는 일이 별로 없습니다. 같은 거울에 이어서 두 번 비추면 아무 일도 하지 않은 것이므로, 쓸모 있는 방법은 두 거울을 번갈아 쓰는 것뿐입니다. 어느 거울로 시작하느냐에 따라 길이 둘로 갈라지고, 두 길은 $m$번째에 같은 곳에서 만납니다. 시계 방향과 반대 방향으로 원탁을 돌아 맞은편에서 만나는 것과 같습니다. $m = \infty$이면 원탁이 아니라 곧은 길이어서 두 사람은 다시 만나지 않습니다.

(2)는 이 걸음을 벡터로 본 것입니다. $m$이 유한할 때 $\alpha_i$에서 출발해 번갈아 비추면, $q$번 비춘 벡터는 $q$가 짝수이면 $\alpha_i$에서, 홀수이면 $\alpha_j$에서 상대 쪽으로 $\pi / m$의 $q$배만큼 벌어진 곳에 있습니다. 계수 $p_q$는 이 각의 사인에서 나옵니다. 걸음 수가 $m$보다 적은 동안에는 벡터가 $\alpha_i$와 $\alpha_j$ 사이의 부채꼴을 벗어나지 않으므로 계수가 음수가 되지 않습니다. 이 사실이 콕세터 군의 원소의 길이를 근의 부호로 읽는 일의 시작입니다.

## 증명

:::idea
(1)은 사인의 덧셈정리이고, (2)는 반사 하나가 계수 하나를 (1)의 점화식대로 바꾼다는 것을 되풀이한 것입니다. (3)에서는 원소를 많아야 $2m$개로 적은 뒤, $s_i s_j$의 위수와 부호로 적어도 $2m$개임을 보입니다.
:::

:::hint
$\sigma_j$는 $x\alpha_i + y\alpha_j$에서 $y$만 바꿉니다. 새 계수를 $x$, $y$, $c$로 적어 보세요.
:::

:::hint
길이가 $m + 1$인 번갈은 곱의 뒤쪽 $m$개에 땋임 관계를 써 보세요. 이웃한 같은 두 글자가 나타납니다.
:::

:::hint
$x = s_i s_j$라 하면 짝수 개의 번갈은 곱은 $x$의 거듭제곱이고, 홀수 개의 번갈은 곱은 $x^k s_i$ 꼴입니다. 두 꼴은 부호 준동형이 가릅니다.
:::

:::proof
**(1)** $m = \infty$이면 $c = 1$이고 $q + 1 = 2q - (q - 1)$이다. $m$이 유한하면 $c = \cos(\pi / m)$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)에서 $\sin((q + 1)\pi / m) + \sin((q - 1)\pi / m) = 2\sin(q\pi / m)\cos(\pi / m)$이고, $\sin(\pi / m) > 0$으로 나누면 점화식을 얻는다. $m \ge 2$이므로 $0 < \pi / m \le \pi / 2$이고 $\sin(\pi / m) > 0$이다([[definition-of-pi|원주율]]의 (3)의 (i)). $\sin(\pi - x) = \sin x$이므로(덧셈정리의 (2)와 $\sin \pi = 0$, $\cos \pi = -1$) $p_{m-1} = p_1 = 1$이고 $p_m = p_0 = 0$이다. $1 \le q < m$이면 $0 < q\pi / m < \pi$이다. 이 각이 $\pi / 2$ 이하이면 그 사인은 양수이고, $\pi / 2$보다 크면 $\sin(q\pi / m) = \sin(\pi - q\pi / m)$이고 $0 < \pi - q\pi / m < \pi / 2$이므로 역시 양수이다. $m = \infty$이면 $p_q = q > 0$이다.

**(2)** $B(\alpha_i, \alpha_j) = -c$이므로 실수 $x$, $y$에서
$$
\begin{aligned}
\sigma_i(x\alpha_i + y\alpha_j) &= (2cy - x)\alpha_i + y\alpha_j, \\
\sigma_j(x\alpha_i + y\alpha_j) &= x\alpha_i + (2cx - y)\alpha_j
\end{aligned}
$$
이다. $q$에 대한 귀납법을 쓴다. $q = 0$이면 $u_0 = 1$이고 $p_1\alpha_i + p_0\alpha_j = \alpha_i$이다. $q$에서 성립한다고 하자. $q$가 짝수이면 $u_{q+1} = s_j u_q$이므로
$$
\begin{aligned}
&\sigma(u_{q+1})\alpha_i \\
&\quad = \sigma_j(p_{q+1}\alpha_i + p_q\alpha_j) \\
&\quad = p_{q+1}\alpha_i + (2c\,p_{q+1} - p_q)\alpha_j \\
&\quad = p_{q+1}\alpha_i + p_{q+2}\alpha_j
\end{aligned}
$$
이다. $q$가 홀수이면 $u_{q+1} = s_i u_q$이므로
$$
\begin{aligned}
&\sigma(u_{q+1})\alpha_i \\
&\quad = \sigma_i(p_q\alpha_i + p_{q+1}\alpha_j) \\
&\quad = (2c\,p_{q+1} - p_q)\alpha_i + p_{q+1}\alpha_j \\
&\quad = p_{q+2}\alpha_i + p_{q+1}\alpha_j
\end{aligned}
$$
이다. $q < m$이면 (1)에 의해 $p_{q+1} \ge 0$, $p_q \ge 0$이고, $q = 0$이면 $p_{q+1} = 1$, $q \ge 1$이면 $p_q > 0$이다.

**(3)** (i) $u \in W_{i,j}$의 $s_i$, $s_j$에 관한 가장 짧은 낱말을 하나 잡고 그 길이를 $q$라 하자. 이웃한 두 글자가 같으면 그 곱이 $1$이므로 둘을 빼어 더 짧은 낱말을 얻는다. 따라서 두 글자는 번갈아 나오고 $u$는 $\operatorname{alt}_q(s_i, s_j)$이거나 $\operatorname{alt}_q(s_j, s_i)$이다. $m$이 유한하고 $q \ge m + 1$이라 하자. $\{g, h\} = \{s_i, s_j\}$이고 낱말이 $g$로 시작한다고 하면, 처음 $m + 1$개의 곱은
$$
\begin{aligned}
\operatorname{alt}_{m+1}(g, h) &= g\operatorname{alt}_m(h, g) \\
&= g\operatorname{alt}_m(g, h) \\
&= gg\operatorname{alt}_{m-1}(h, g) \\
&= \operatorname{alt}_{m-1}(h, g)
\end{aligned}
$$
이다. 둘째 등호는 $(gh)^m = 1$과 콕세터 행렬과 콕세터 군의 (4)이다. 그러면 $u$를 $q - 2$개의 곱으로 쓸 수 있어 모순이다. 따라서 $q \le m$이다. 이 논법은 $s_i^2 = s_j^2 = 1$과 $m$이 유한할 때의 $(s_i s_j)^m = 1$만 썼다.

(ii), (iii) $x = s_i s_j$라 하고 $\varepsilon$을 부호 준동형이라 하자. $k \ge 0$이면 $\operatorname{alt}_{2k}(s_i, s_j) = x^k$이고 $\operatorname{alt}_{2k}(s_j, s_i) = (s_j s_i)^k = x^{-k}$이다. 또 $\operatorname{alt}_{2k+1}(s_i, s_j) = x^k s_i$이고, $s_j = x^{-1}s_i$이므로 $\operatorname{alt}_{2k+1}(s_j, s_i) = (s_j s_i)^k s_j = x^{-k-1}s_i$이다. $\varepsilon(x^l) = 1$이고 $\varepsilon(x^l s_i) = -1$이므로 $x^l$ 꼴의 원소와 $x^l s_i$ 꼴의 원소는 겹치지 않는다. 쌍선형 형식과 기하 표현의 (5)에 의해 $x$의 위수는 $m$이다.

$m = \infty$이면 [[order-of-an-element|원소의 위수]]의 (4)에 의해 $l \ne l'$일 때 $x^l \ne x^{l'}$이다. 짝수 개의 곱의 지수는 $0$과 $k$, $-k$($k \ge 1$)이고 홀수 개의 곱의 지수는 $k$, $-k - 1$($k \ge 0$)이므로, 두 경우 모두 지수가 되풀이되지 않는다. 이것이 (iii)이다. $m$이 유한하면 $x^l$ 꼴의 원소가 $m$개, $x^l s_i$ 꼴의 원소가 $m$개이므로 $|W_{i,j}| \ge 2m$이다. 한편 $\operatorname{alt}_m(s_i, s_j) = \operatorname{alt}_m(s_j, s_i)$이므로 (i)에 의해 $W_{i,j}$의 원소는 모두 (ii)의 목록에 있고, 목록의 길이는 $1 + 2(m - 1) + 1 = 2m$이다. 따라서 목록의 원소는 모두 다르고 $|W_{i,j}| = 2m$이다.

(iv) $u$가 적힌 두 원소 가운데 하나이고 $q' = \operatorname{wl}_{i,j}(u)$라 하자. (i)의 증명에 의해 $q' \le m$이고 $u$는 길이 $q'$인 번갈은 곱이다. (ii), (iii)에 의해 길이가 $m$ 이하인 번갈은 곱은 길이가 다르면 다른 원소이므로 $q' = q$이다.

(v) 그 행렬을 $M'$이라 하고 표준 계의 생성원을 $t_1$, $t_2$라 하자. $s_i$, $s_j$는 $M'$의 관계를 지키므로 $h(t_1) = s_i$, $h(t_2) = s_j$인 준동형 $h : W(M') \to W_{i,j}$가 있고, $W_{i,j}$가 $\{s_i, s_j\}$로 생성되므로 $h$는 전사이다. (i)의 논법은 $W(M')$에도 통하므로 $W(M')$의 모든 원소는 $0 \le q \le m$인 번갈은 곱 $\operatorname{alt}_q(t_1, t_2)$나 $\operatorname{alt}_q(t_2, t_1)$이고, $m$이 유한하면 $q = m$인 둘은 같다. $h$는 이것을 $\operatorname{alt}_q(s_i, s_j)$, $\operatorname{alt}_q(s_j, s_i)$로 보내고 (ii), (iii)에 의해 그 값들은 서로 다르다. 따라서 $h$는 단사이고 동형사상이다. 콕세터 계의 (1)에 의해 (v)가 성립한다.

**(4)** $m$이 홀수라 하자. $m \ge 3$이고 $w = \operatorname{alt}_{m-1}(s_i, s_j)$는 항이 짝수 개이므로 $s_j$로 끝난다. 따라서 $w s_i = \operatorname{alt}_m(s_i, s_j) = \operatorname{alt}_m(s_j, s_i) = s_j\operatorname{alt}_{m-1}(s_i, s_j) = s_j w$이다. $w = u_{m-1}$이고 $m - 1$은 짝수이므로 (2)와 (1)에 의해 $\sigma(w)\alpha_i = p_m\alpha_i + p_{m-1}\alpha_j = \alpha_j$이다.

$m$이 짝수이면 $w = \operatorname{alt}_{m-1}(s_j, s_i)$는 항이 홀수 개이므로 $s_j$로 끝난다. 따라서 $w s_i = \operatorname{alt}_m(s_j, s_i) = \operatorname{alt}_m(s_i, s_j) = s_i\operatorname{alt}_{m-1}(s_j, s_i) = s_i w$이다. $w = u_{m-1}$이고 $m - 1$은 홀수이므로 $\sigma(w)\alpha_i = p_{m-1}\alpha_i + p_m\alpha_j = \alpha_i$이다.
:::

## 예시와 반례

:::example[성분이 4 인 경우]
$m = 4$이면 $c = \sqrt{2}/2$이고 $p_0, p_1, p_2, p_3, p_4 = 0, 1, \sqrt{2}, 1, 0$입니다. (2)의 벡터는
$$
\begin{aligned}
\sigma(u_0)\alpha_i &= \alpha_i, \\
\sigma(u_1)\alpha_i &= \alpha_i + \sqrt{2}\,\alpha_j, \\
\sigma(u_2)\alpha_i &= \alpha_i + \sqrt{2}\,\alpha_j, \\
\sigma(u_3)\alpha_i &= \alpha_i
\end{aligned}
$$
입니다. $\sigma_i$가 $\alpha_i + \sqrt{2}\,\alpha_j$를 고정하므로 둘째와 셋째가 같습니다. 마지막 줄은 (4)의 짝수인 경우이고, $s_j s_i s_j$가 $s_i$와 교환한다는 것과 맞습니다.
:::

:::example[성분이 무한인 경우]
$m = \infty$이면 $q$가 짝수일 때 $\sigma(u_q)\alpha_i = (q + 1)\alpha_i + q\alpha_j$이고 홀수일 때 $q\alpha_i + (q + 1)\alpha_j$입니다. 계수가 끝없이 커지므로 이 벡터들은 모두 다르고 부호가 바뀌는 일도 없습니다.
:::

:::counterexample[글자 수가 성분과 같으면 부호가 바뀐다]
(2)의 뒷부분에서 $q < m$을 $q \le m$으로 바꿀 수 없습니다. $m = 3$, $q = 3$이면 $p_4 = \sin(4\pi / 3)/\sin(\pi / 3) = -1$이고 $p_3 = 0$이므로 $\sigma(u_3)\alpha_i = -\alpha_j$입니다. $u_3 = s_j s_i s_j = s_i s_j s_i$는 $s_i$로 끝나는 낱말로도 쓸 수 있고, 그것이 부호가 바뀌는 까닭입니다.
:::

## 확인 질문

:::check[$m(i, j) = 5$일 때 $s_j$를 $w s_i w^{-1}$로 쓰는 $w$를 하나 찾으면?]
(4)에 의해 $w = \operatorname{alt}_4(s_i, s_j) = s_i s_j s_i s_j$입니다. $w s_i = s_i s_j s_i s_j s_i$이고 $s_j w = s_j s_i s_j s_i s_j$이므로, $w s_i = s_j w$는 $5$개짜리 땋임 관계 바로 그것입니다.
:::

:::check[$m(i, j) = 6$일 때 $\operatorname{wl}_{i,j}\bigl((s_i s_j)^4\bigr)$은?]
$4$입니다. $x = s_i s_j$라 하면 $x^6 = 1$이므로 $x^4 = x^{-2} = (s_j s_i)^2 = \operatorname{alt}_4(s_j, s_i)$이고, (3)의 (iv)에 의해 길이는 $4$입니다. 글자 여덟 개로 적은 원소를 네 개로 줄인 것입니다.
:::
