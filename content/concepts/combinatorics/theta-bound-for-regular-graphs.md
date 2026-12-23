---
title: 정칙 그래프의 로바스 수의 한계
title_en: The Theta Bound for Regular Graphs
aliases: [정칙 그래프의 로바스 한계, 호프만–로바스 부등식, 고윳값과 섀넌 용량, Hoffman–Lovász bound, theta bound for regular graphs, spectral bound on the Shannon capacity]
kind: theorem
field: combinatorics
msc: ["05C50", "05C69", "94A15"]
level: undergrad
summary: 정칙 그래프의 가장 작은 고윳값으로 정규직교 표현을 하나 만들어, 안정집합의 크기에 대한 호프만의 한계가 로바스 수와 섀넌 용량의 한계이기도 함을 증명한다. 여그래프에 같은 정리를 써서 로바스 수를 아래에서 어림하고, 강한 정칙 그래프에서는 두 어림이 같아 로바스 수가 정해진다는 것을 보인다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, square-root-exists, sum-over-a-finite-set, finite-sum-of-vectors, determinant-and-trace-of-linear-map, eigenvalue-and-eigenvector, inner-product-space, norm-in-inner-product-space, orthonormal-basis, graph, bipartite-graph, graph-homogeneous-set, symmetric-weight-operators, adjacency-matrix-and-walks, ordered-eigenvalues, spectrum-closed-walks-and-diameter, spectra-of-complete-graphs-and-complements, hoffman-ratio-bound, strongly-regular-graph, eigenvalues-of-strongly-regular-graphs, strong-product-of-graphs, shannon-capacity-of-a-graph, orthonormal-representation-of-a-graph, lovasz-theta-bound]
proof: full
sources:
  - ref: lavi-sason-shannon-capacity
    loc: "Theorem 2.19, Theorem 2.20, p.15"
    checked: original
    note: "Theorem 2.20 이 (2)의 (i)이다. 출처는 증명 없이 로바스의 논문을 가리키고, 변에 대하여 추이적인 그래프에서 등호라고 적는다. 이 항목은 그 등호를 다루지 않는다. (4)에 쓰는 ϑ(G)ϑ(Ḡ) ≥ n 은 Theorem 2.19 이다."
  - ref: sason-strongly-regular-friendship
    loc: "2절 Preliminaries 의 식 (6), Theorem 2.1, pp.5–6; Theorem 2.2, Corollary 2.1, p.6"
    checked: original
    note: "Theorem 2.1 의 (7)의 오른쪽 부등식이 (2)의 (i), 왼쪽 부등식이 (4)이고, (8)은 여그래프에 대한 같은 부등식이다. 강한 정칙 그래프에서 등호라는 것과 Theorem 2.2, Corollary 2.1 이 (5)이다. 출처는 이 정리들을 저자의 앞 논문에서 가져와 증명 없이 적는다. 이 항목은 (5)를 두 어림이 같다는 것에서 얻는다. 식 (6)을 출처는 'Hoffman-Lovász inequality' 라 부른다."
  - ref: haemers-hoffman-ratio-bound
    loc: "2절 The bound, Theorem 1 과 그 증명, p.2; 3절 History, pp.2–3; 4절 Interlacing eigenvalues, p.4"
    checked: original
    note: "호프만의 한계가 섀넌 용량의 한계이기도 하다는 것과, 모든 행의 합이 k 인 무게를 준 인접행렬에서도 성립한다는 것이 p.3 에 있다. 뒤의 것이 (1)이 무게에 대한 꼴인 까닭이다. p.2 는 강한 정칙 그래프에서 (5)의 가정인 등식을 적고, 여그래프에서 얻은 안정집합의 한계가 호프만의 한계와 같아진다고 한다. p.4 는 여그래프에 호프만의 한계를 써서 얻는 clique 의 크기의 한계 n(λ₂ + 1)/(λ₂ + n − k) 를 적으며, 이것이 (4)의 첫 부등식의 오른쪽과 같은 수이다. '역사와 맥락'은 p.3 의 말이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 완전그래프는 [[graph|그래프]], $d$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]], 안정집합과 $\alpha(G)$, 여그래프 $\overline{G}$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 대칭 무게 $a$와 $a_x$, 인접 사상 $\mathrm{M}_a$, $e_x$, $e_V$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k(\mathrm{M}_a)$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다. 정규직교 표현은 [[orthonormal-representation-of-a-graph|그래프의 정규직교 표현]], 강한 거듭제곱 $G^{\boxtimes k}$는 [[strong-product-of-graphs|그래프의 강한 곱]], 섀넌 용량 $\Theta(G)$는 [[shannon-capacity-of-a-graph|그래프의 섀넌 용량]], 로바스 수 $\vartheta(G)$는 [[lovasz-theta-bound|로바스 수와 섀넌 용량]], 강한 정칙 그래프는 [[strongly-regular-graph|강한 정칙 그래프]]의 것이다.

$G = (V, E)$가 그래프이고 $n = |V|$라 하자. 다음이 성립한다.

1. (무게로 만드는 표현) $a$가 $V$ 위의 대칭 무게이고, 같거나 $G$에서 인접하지 않는 모든 $x, y \in V$에서 $a(x, y) = 0$이라 하자. $d$가 양의 실수이고 모든 $x \in V$에서 $a_x = d$라 하자. $a$의 값은 음수여도 된다. $\tau = \lambda^\downarrow_n(\mathrm{M}_a)$라 하면 $\tau < 0$이고, $G$의 $\mathbb{R}^V$ 안의 정규직교 표현 $u$와 단위벡터 $c \in \mathbb{R}^V$가 있어 모든 $v \in V$에서
   $$
   \langle c, u_v \rangle^2 = \frac{1}{n} \Bigl(1 - \frac{d}{\tau}\Bigr)
   $$
   이다. 따라서
   $$
   \vartheta(G) \le \frac{n}{1 - d/\tau} = \frac{-\tau}{d - \tau}\, n
   $$
   이다.
2. (정칙 그래프) $d \ge 1$이 정수이고 $G$가 $d$-정칙 그래프이며 $\tau = \lambda^\downarrow_n(G)$라 하자.
   - (i) 다음이 성립한다.
     $$
     \begin{aligned}
     \alpha(G) \le \Theta(G) &\le \vartheta(G) \\
     &\le \frac{n}{1 - d/\tau}
     \end{aligned}
     $$
   - (ii) 모든 자연수 $k$에서 $\alpha(G^{\boxtimes k}) \le \bigl(\frac{n}{1 - d/\tau}\bigr)^k$이다.
   - (iii) $\vartheta(G) \le \frac{n}{2}$이다.
3. (안정집합이 한계에 닿을 때) $G$, $d$, $\tau$가 (2)와 같고 $\alpha(G) = \frac{n}{1 - d/\tau}$이면
   $$
   \begin{aligned}
   \alpha(G) = \Theta(G) &= \vartheta(G) \\
   &= \frac{n}{1 - d/\tau}
   \end{aligned}
   $$
   이다. 특히 $G$가 [[bipartite-graph|이분 그래프]]이면 $\Theta(G) = \vartheta(G) = \frac{n}{2}$이다.
4. (아래에서 어림하기) $G$, $d$가 (2)와 같고 $G$가 완전그래프가 아니라 하자. $\lambda_2 = \lambda^\downarrow_2(G)$라 하면 $\lambda_2 > -1$이고
   $$
   \begin{aligned}
   \vartheta(\overline{G}) &\le \frac{n(1 + \lambda_2)}{n - d + \lambda_2}, \\
   \vartheta(G) &\ge \frac{n - d + \lambda_2}{1 + \lambda_2}
   \end{aligned}
   $$
   이다.
5. (두 어림이 같을 때) $G$, $d$, $\tau$, $\lambda_2$가 (4)와 같고
   $$
   (d - \lambda_2)(d - \tau) = n(d + \lambda_2 \tau)
   $$
   라 하자. 그러면
   $$
   \begin{aligned}
   \vartheta(G) &= \frac{n}{1 - d/\tau}, \\
   \vartheta(\overline{G}) &= 1 - \frac{d}{\tau}
   \end{aligned}
   $$
   이고 $\vartheta(G)\, \vartheta(\overline{G}) = n$이다. 강한 정칙 그래프는 모두 이 가정을 만족한다.
:::

:::english
Let $G = (V, E)$ be a graph and $n = |V|$. The following hold.

1. (A representation from weights) Let $a$ be a symmetric weight on $V$ with $a(x, y) = 0$ whenever $x, y \in V$ are equal or not adjacent in $G$. Let $d$ be a positive real number with $a_x = d$ for all $x \in V$. The values of $a$ may be negative. Put $\tau = \lambda^\downarrow_n(\mathrm{M}_a)$. Then $\tau < 0$, and there are an orthonormal representation $u$ of $G$ in $\mathbb{R}^V$ and a unit vector $c \in \mathbb{R}^V$ such that for every $v \in V$
   $$
   \langle c, u_v \rangle^2 = \frac{1}{n} \Bigl(1 - \frac{d}{\tau}\Bigr).
   $$
   Hence
   $$
   \vartheta(G) \le \frac{n}{1 - d/\tau} = \frac{-\tau}{d - \tau}\, n.
   $$
2. (Regular graphs) Let $d \ge 1$ be an integer, let $G$ be a $d$-regular graph, and let $\tau = \lambda^\downarrow_n(G)$.
   - (i) The following holds:
     $$
     \begin{aligned}
     \alpha(G) \le \Theta(G) &\le \vartheta(G) \\
     &\le \frac{n}{1 - d/\tau}.
     \end{aligned}
     $$
   - (ii) $\alpha(G^{\boxtimes k}) \le \bigl(\frac{n}{1 - d/\tau}\bigr)^k$ for every natural number $k$.
   - (iii) $\vartheta(G) \le \frac{n}{2}$.
3. (When a stable set attains the bound) Let $G$, $d$, $\tau$ be as in (2). If $\alpha(G) = \frac{n}{1 - d/\tau}$, then
   $$
   \begin{aligned}
   \alpha(G) = \Theta(G) &= \vartheta(G) \\
   &= \frac{n}{1 - d/\tau}.
   \end{aligned}
   $$
   In particular, if $G$ is bipartite, then $\Theta(G) = \vartheta(G) = \frac{n}{2}$.
4. (An estimate from below) Let $G$, $d$ be as in (2) and suppose that $G$ is not complete. Put $\lambda_2 = \lambda^\downarrow_2(G)$. Then $\lambda_2 > -1$ and
   $$
   \begin{aligned}
   \vartheta(\overline{G}) &\le \frac{n(1 + \lambda_2)}{n - d + \lambda_2}, \\
   \vartheta(G) &\ge \frac{n - d + \lambda_2}{1 + \lambda_2}.
   \end{aligned}
   $$
5. (When the two estimates agree) Let $G$, $d$, $\tau$, $\lambda_2$ be as in (4) and suppose that
   $$
   (d - \lambda_2)(d - \tau) = n(d + \lambda_2 \tau).
   $$
   Then
   $$
   \begin{aligned}
   \vartheta(G) &= \frac{n}{1 - d/\tau}, \\
   \vartheta(\overline{G}) &= 1 - \frac{d}{\tau},
   \end{aligned}
   $$
   and $\vartheta(G)\, \vartheta(\overline{G}) = n$. Every strongly regular graph satisfies this assumption.
:::

## 직관

섀넌 용량을 위에서 누르려면 정규직교 표현을 하나 내놓으면 됩니다. 문제는 어떤 벡터를 적느냐입니다. 이어지지 않은 두 꼭짓점의 벡터가 직교해야 하는데, 인접행렬은 바로 그 자리에 $0$을 갖고 있습니다. 그러니 인접행렬에 단위행렬의 상수배를 더해, 벡터들끼리의 내적을 모두 적은 표로 읽을 수 있으면 됩니다.

내적의 표가 되려면 이차식이 음수가 되지 않아야 합니다. 가장 작은 고윳값이 $\tau < 0$이면 $\mathrm{M}$을 $-\tau$로 나누고 항등사상을 더한 것이 그 조건을 겨우 채웁니다. 더 작은 수로 나누면 음의 고윳값이 생기고, 더 큰 수로 나누면 벡터들이 서로 덜 기울어 한계가 약해집니다.

손잡이는 모든 벡터의 합의 방향으로 잡습니다. 정칙이라는 가정은 여기에 쓰입니다. 모든 꼭짓점에서 무게의 합이 같으므로 합 벡터가 모든 $u_v$와 똑같은 내적을 갖고, 값이 한 꼭짓점 때문에 나빠지는 일이 없습니다.

결론은 [[hoffman-ratio-bound|호프만의 한계]]와 같은 수입니다. 안정집합 하나를 누르던 수가 모든 강한 거듭제곱의 안정집합을 한꺼번에 누르게 됩니다. (3)처럼 안정집합이 이미 이 한계에 닿아 있으면 낱말을 길게 써도 글자 하나의 몫은 늘지 않습니다.

(4)는 같은 정리를 여그래프에 쓴 것입니다. 두 로바스 수의 곱이 $n$ 이상이므로 여그래프의 로바스 수를 위에서 누르면 $G$의 로바스 수가 아래에서 받쳐집니다. 강한 정칙 그래프에서는 위아래의 어림이 꼭 맞습니다.

## 증명

:::idea
$i + \frac{1}{-\tau}\mathrm{M}_a$의 고윳값은 모두 $0$ 이상이므로, 크기순 고윳값 기저에서 좌표마다 고윳값의 제곱근을 곱하면 내적이 이 사상의 성분인 벡터 $u_v$를 얻는다. $c$는 $\sum_v u_v$의 방향으로 잡는다. (2)와 (3)은 로바스 수와 섀넌 용량의 (1), (2), (4)에 넣은 것이고, (4)와 (5)는 여그래프에 (2)를 쓴 뒤 두 로바스 수의 곱이 $n$ 이상이라는 것을 쓴다.
:::

:::hint
$\langle u_v, u_w \rangle = \langle Be_v, e_w \rangle$이면 $\sum_{v} \langle u_v, u_w \rangle$는 얼마입니까? $\mathrm{M}_a e_V = d\, e_V$를 쓰십시오.
:::

:::hint
(4)에서는 여그래프의 가장 작은 고윳값을 $\lambda_2$로 적으십시오. 여그래프의 차수는 $n - 1 - d$입니다.
:::

:::proof
[[lovasz-theta-bound|로바스 수와 섀넌 용량]]을 (로바스)라 줄여 부른다.

**(1).** $\mathrm{M} = \mathrm{M}_a$라 하고 $\mathrm{M}$의 크기순 고윳값 기저 $b_1, \dots, b_n$을 잡아 $\mathrm{M} b_k = \lambda_k b_k$라 하자([[ordered-eigenvalues|크기순 고윳값]]의 (1)). [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (2)의 (ii)에 의해 $\mathrm{M} e_V = d\, e_V$이므로 $\lambda_1 \ge d > 0$이다. 같은 항목의 (7)과 크기순 고윳값의 (5)에 의해 $\sum_{k=1}^{n} \lambda_k = \operatorname{tr} \mathrm{M} = \sum_{x \in V} a(x, x) = 0$이다. 그러므로 $\tau = \lambda_n < 0$이다.

$B = i + \frac{1}{-\tau} \mathrm{M}$, $\mu_k = 1 + \frac{\lambda_k}{-\tau}$라 하면 $B b_k = \mu_k b_k$이고, $\lambda_k \ge \tau$이므로 $\mu_k \ge 0$이다. $v \in V$에 대하여
$$
u_v = \sum_{k=1}^{n} \sqrt{\mu_k}\, \langle e_v, b_k \rangle\, b_k
$$
로 정한다. $b_1, \dots, b_n$이 정규직교 기저이므로 모든 $v, w \in V$에서
$$
\begin{aligned}
\langle u_v, u_w \rangle &= \sum_{k=1}^{n} \mu_k \langle e_v, b_k \rangle \langle e_w, b_k \rangle \\
&= \langle B e_v, e_w \rangle
\end{aligned}
$$
이다. 대칭 무게가 정하는 두 사상의 (3)의 (i)에 의해 $\langle \mathrm{M} e_v, e_w \rangle = a(v, w)$이다. 따라서 $\langle u_v, u_v \rangle = 1 + \frac{a(v, v)}{-\tau} = 1$이고, $v \ne w$가 인접하지 않으면 $\langle u_v, u_w \rangle = \frac{a(v, w)}{-\tau} = 0$이다. 곧 $u$는 $G$의 $\mathbb{R}^V$ 안의 정규직교 표현이다.

$\beta = 1 - \frac{d}{\tau} = 1 + \frac{d}{-\tau}$라 하자. $\beta > 1$이고 $B e_V = \beta e_V$이다. $s = \sum_{v \in V} u_v$라 하면 $\sum_{v \in V} e_v = e_V$이므로 모든 $w \in V$에서
$$
\begin{aligned}
\langle s, u_w \rangle &= \sum_{v \in V} \langle B e_v, e_w \rangle \\
&= \langle B e_V, e_w \rangle = \beta
\end{aligned}
$$
이고, $w$에 대하여 더하면 $\lVert s \rVert^2 = n\beta > 0$이다. $c = \frac{1}{\lVert s \rVert} s$는 단위벡터이고
$$
\langle c, u_w \rangle^2 = \frac{\beta^2}{n\beta} = \frac{\beta}{n}
$$
이다. $t = \frac{n}{\beta}$이면 모든 $w$에서 $t \langle c, u_w \rangle^2 = 1$이므로, (로바스)의 (1)에 의해 $\vartheta(G) \le \frac{n}{\beta}$이다. 분모와 분자에 $-\tau$를 곱하면 $\frac{n}{\beta} = \frac{-\tau n}{d - \tau}$이다.

**(2).** $a = a^G$는 (1)의 가정을 만족한다. 고리가 없고, 인접하지 않는 두 꼭짓점에서 값이 $0$이며, $a_x = d$이기 때문이다. 이것과 (로바스)의 (4)를 합치면 (i)이고, (로바스)의 (2)의 $\alpha(G^{\boxtimes k}) \le \vartheta(G)^k$과 합치면 (ii)이다. (iii) [[hoffman-ratio-bound|호프만의 안정집합 한계]]의 (3)의 (i)에 의해 $0 < -\tau \le d$이므로 $1 - \frac{d}{\tau} \ge 2$이다.

**(3).** (2)의 (i)의 양 끝이 같으므로 사이의 수가 모두 같다. $G$가 이분 그래프이면 호프만의 안정집합 한계의 (4)에 의해 $\alpha(G) = \frac{n}{2}$이고 $\tau = -d$이므로, $\frac{n}{1 - d/\tau} = \frac{n}{2}$가 되어 가정이 성립한다.

**(4).** $d' = n - 1 - d$라 하자. $G$가 완전그래프가 아니므로 $d' \ge 1$이다. [[spectra-of-complete-graphs-and-complements|완전그래프와 여그래프의 스펙트럼]]의 (5)의 (iii)에 의해 $\overline{G}$는 $d'$-정칙 그래프이고, 그 크기순 고윳값은 $d'$과 $-1 - \lambda^\downarrow_j(G)$($2 \le j \le n$)를 늘어놓은 것이다. 뒤의 수 가운데 가장 작은 것은 $-1 - \lambda_2$이다. 호프만의 안정집합 한계의 (3)의 (i)을 $\overline{G}$에 쓰면 가장 작은 고윳값은 음수이므로 $d'$이 아니다. 따라서 그것은 $-1 - \lambda_2$이고 $\lambda_2 > -1$이다. (2)의 (i)을 $\overline{G}$에 쓰면
$$
\begin{aligned}
\vartheta(\overline{G}) &\le \frac{n}{1 + \frac{n - 1 - d}{1 + \lambda_2}} \\
&= \frac{n(1 + \lambda_2)}{n - d + \lambda_2}
\end{aligned}
$$
이다. $n - d + \lambda_2 = d' + (1 + \lambda_2) > 0$이다. (로바스)의 (7)에 의해 $\vartheta(G) \ge \frac{n}{\vartheta(\overline{G})}$이므로 둘째 부등식을 얻는다.

**(5).** $p = \frac{n - d + \lambda_2}{1 + \lambda_2}$, $q = \frac{-\tau n}{d - \tau}$라 하자. (4)와 (2)에 의해 $p \le \vartheta(G) \le q$이다. 두 분모가 양수이므로 $p = q$인 것은 정확히
$$
\begin{aligned}
&(n - d + \lambda_2)(d - \tau) \\
&\qquad + \tau n (1 + \lambda_2) = 0
\end{aligned}
$$
일 때이다. 왼쪽을 펼치면
$$
\begin{aligned}
&nd - n\tau - (d - \lambda_2)(d - \tau) \\
&\qquad + n\tau + n \lambda_2 \tau \\
&= n(d + \lambda_2 \tau) \\
&\qquad - (d - \lambda_2)(d - \tau)
\end{aligned}
$$
이고 가정에 의해 $0$이다. 따라서 $\vartheta(G) = q = \frac{n}{1 - d/\tau}$이다. (4)에 의해 $\vartheta(\overline{G}) \le \frac{n}{p} = \frac{n}{q}$이고 (로바스)의 (7)에 의해 $\vartheta(\overline{G}) \ge \frac{n}{\vartheta(G)} = \frac{n}{q}$이므로 $\vartheta(\overline{G}) = \frac{n}{q} = 1 - \frac{d}{\tau}$이다. 두 수의 곱은 $n$이다.

$G$가 매개변수 $(n, k, a, c)$인 강한 정칙 그래프라 하자(여기서만 $a$, $c$는 매개변수이다). $G$는 $k$-정칙이고 $1 \le k \le n - 2$이므로 $d = k \ge 1$이고 완전그래프가 아니다. [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 (3)에 의해 $\lambda_2 = r$, $\tau = s$이고, (1)에 의해 $rs = c - k$이고 $(k - r)(k - s) = nc$이다. 그러므로 $n(d + \lambda_2 \tau) = n(k + c - k) = nc = (d - \lambda_2)(d - \tau)$이다.
:::

## 예시와 반례

:::example[가로세로 세 칸의 룩 그래프]
아홉 칸 $\{1, 2, 3\} \times \{1, 2, 3\}$을 꼭짓점으로 하고, 같은 가로줄이나 같은 세로줄에 있는 서로 다른 두 칸을 이은 그래프를 $G$라 합시다. $4$-정칙입니다. 한 줄에 있는 두 칸의 공통 이웃은 그 줄의 나머지 한 칸이고, 가로줄과 세로줄이 모두 다른 두 칸의 공통 이웃은 두 칸입니다. 그래서 매개변수 $(9, 4, 1, 2)$인 강한 정칙 그래프이고, 둘째로 큰 고윳값은 $1$, 가장 작은 고윳값은 $-2$입니다. (5)에 의해 $\vartheta(G) = \frac{9}{1 + 2} = 3$이고 $\vartheta(\overline{G}) = 3$입니다. 대각선의 세 칸이 안정집합이므로 $\alpha(G) = 3$이고, (3)에 의해 $\Theta(G) = 3$입니다.
:::

:::example[완전그래프 여러 개를 나란히 둔 그래프]
$m \ge 2$이고 $G$가 꼭짓점이 $m$개인 완전그래프 $l$개를 변으로 잇지 않고 나란히 둔 그래프라 합시다. $d = m - 1$이고 가장 작은 고윳값은 $-1$이며 $n = lm$입니다. (2)의 한계는 $\frac{lm}{1 + (m - 1)} = l$이고, 완전그래프마다 꼭짓점을 하나씩 고르면 원소가 $l$개인 안정집합이 됩니다. (3)에 의해 $\Theta(G) = l$입니다. 헷갈리는 글자끼리 묶음을 이루고 묶음이 다르면 헷갈리지 않는 경우이니, 묶음마다 하나씩 쓰는 것보다 나은 방법이 없다는 뜻입니다.
:::

:::example[무게를 바꾸면 한계가 좋아지는 그래프]
삼각형 $\{1, 2, 3\}$과 $\{4, 5, 6\}$에 변 $\{1, 4\}$, $\{2, 5\}$, $\{3, 6\}$을 더한 그래프 $G$는 $3$-정칙이고 고윳값은 $3, 1, 0, 0, -2, -2$입니다. (2)의 한계는 $\frac{6}{1 + 3/2} = \frac{12}{5}$입니다. 이제 삼각형의 변에 무게 $1$, 새로 더한 세 변에 무게 $0$을 주면 $d = 2$이고 가장 작은 고윳값은 $-1$이므로, (1)에 의해 $\vartheta(G) \le \frac{6}{1 + 2} = 2$입니다. $\{1, 5\}$가 안정집합이므로 $\vartheta(G) = \Theta(G) = 2$입니다. (2)의 한계 $\frac{12}{5}$은 로바스 수가 아닙니다.
:::

:::counterexample[완전그래프를 (4)에 넣으면]
꼭짓점이 $n \ge 2$개인 완전그래프에서는 $\lambda_2 = -1$이고 $d = n - 1$이므로 (4)의 두 식의 분모가 모두 $0$입니다. 여그래프에 변이 없어 (2)를 쓸 수 없는 경우입니다. 이때는 [[lovasz-theta-bound|로바스 수와 섀넌 용량]]의 (6)에 의해 $\vartheta(G) = 1$, $\vartheta(\overline{G}) = n$입니다. (2)의 한계도 $\frac{n}{1 + (n - 1)} = 1$로 맞습니다.
:::

## 역사와 맥락

Haemers 의 글에 따르면 로바스는 1979년의 논문에서 이 부등식을 진술했고, 감사의 말에서 이것을 호프만의 공으로 돌렸습니다. 같은 글은 호프만의 한계가 섀넌 용량의 한계이기도 하다는 것을 호프만의 증명에서 몇 걸음이면 보일 수 있다고 적습니다.

## 확인 질문

:::check[(1)에서 $a(x, x) = 0$이라는 가정은 어디에 쓰이는가?]
두 곳입니다. 고윳값의 합이 $0$이 되어 $\tau < 0$이라는 것과, $\langle u_v, u_v \rangle = 1 + \frac{a(v, v)}{-\tau}$가 $1$이라는 것입니다. 고리가 있는 회로망에서는 둘 다 틀릴 수 있습니다.
:::

:::check[여덟 꼭짓점을 둥글게 잇고 마주 보는 꼭짓점끼리도 이은 그래프의 가장 작은 고윳값은 $-1 - \sqrt{2}$이다. 이 그래프 $G$에서 $\alpha(G^{\boxtimes 2})$은 많아야 얼마인가?]
차수가 $3$이므로 (2)의 한계는
$$
\begin{aligned}
\frac{8(1 + \sqrt{2})}{4 + \sqrt{2}} &= \frac{8(2 + 3\sqrt{2})}{14} \\
&\approx 3.567
\end{aligned}
$$
입니다. 제곱하면 약 $12.73$이므로 $\alpha(G^{\boxtimes 2}) \le 12$입니다. $\alpha(G)$는 $3$ 이하이고, 이 말만으로는 거듭제곱에 대하여 $9$ 이하라고 할 수 없습니다.
:::
