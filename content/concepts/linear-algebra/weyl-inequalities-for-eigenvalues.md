---
title: 고윳값의 바일 부등식
title_en: Weyl's Inequalities for Eigenvalues
aliases: [바일 부등식, 바일의 고윳값 부등식, 합의 고윳값, 계수가 작은 섭동, Weyl inequalities, eigenvalues of a sum, low rank perturbation]
kind: theorem
field: linear-algebra
msc: ["15A42", "15A18"]
level: undergrad
summary: 두 자기수반사상의 합의 고윳값을 각각의 고윳값으로 어림하는 바일 부등식을 증명한다. 이차식이 0 이상인 사상을 더하면 모든 고윳값이 커지거나 그대로이고, 더한 사상의 계수가 작으면 번호가 그만큼만 밀린다는 꼴도 증명한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, absolute-value, dimension, subspace-intersection-and-sum, linear-map, linear-maps-form-a-vector-space, rank-nullity-theorem, rank-and-nullity, inner-product-space, norm-in-inner-product-space, self-adjoint-map, eigenvalue-and-eigenvector, ordered-eigenvalues, courant-fischer-theorem]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "11절 More eigenvalues 의 Eigenvalues of symmetric matrices: Cauchy and Weyl, Theorem 11.7, Corollary 11.8, Proposition 11.9, p.78; Subgraphs, Theorem 11.13, p.80"
    checked: original
    note: "출처는 고윳값을 작은 것부터 세므로 Theorem 11.7 은 아래쪽 어림이고, 이 항목의 (1)의 둘째 부등식이다. Corollary 11.8 의 식 (10)이 (2)의 (i)이다. 출처는 세 부분공간의 차원의 합이 2n 보다 크면 영벡터가 아닌 공통의 벡터가 있다는 것으로 증명하고, 이 항목은 두 부분공간의 교집합의 차원을 센 뒤 쿠란트–피셔 정리를 쓴다. Proposition 11.9 는 식 (10)을 인접행렬에 −1 을 곱한 것과 차수의 대각행렬에 쓰고, Theorem 11.13 은 그래프에서 변 하나를 지울 때에 쓴다. 블록 '그래프에 변을 하나 더하기'도 변 하나를 다루지만 (3)까지 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
크기순 고윳값 $\lambda^\downarrow_k$, $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]], 자기수반은 [[self-adjoint-map|자기수반사상과 대칭행렬]], 계수 $\operatorname{rank}$는 [[rank-and-nullity|계수와 퇴화차수]], 합 $S + T$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이다. $E$가 유한차원 [[inner-product-space|내적공간]]이고 $n = \dim E \ge 1$이며 $S, T : E \to E$가 자기수반이라 하자. $S + T$도 자기수반이고, 다음이 성립한다.

1. (**바일 부등식**, Weyl's inequalities) $i$, $j$가 자연수이고 $i + j - 1 \le n$이면
   $$
   \begin{aligned}
   \lambda^\downarrow_{i + j - 1}(S + T) &\le \lambda^\downarrow_i(S) + \lambda^\downarrow_j(T), \\
   \lambda^\uparrow_{i + j - 1}(S + T) &\ge \lambda^\uparrow_i(S) + \lambda^\uparrow_j(T)
   \end{aligned}
   $$
   이다.
2. (같은 번호의 고윳값) $1 \le k \le n$인 모든 $k$에서 다음이 성립한다.
   - (i) $\lambda^\downarrow_k(S) + \lambda^\downarrow_n(T) \le \lambda^\downarrow_k(S + T) \le \lambda^\downarrow_k(S) + \lambda^\downarrow_1(T)$이다. 두 부등식은 $k$번째 고윳값의 $\lambda^\downarrow_k$를 모두 $\lambda^\uparrow_k$로 바꾸어도 성립한다($\lambda^\downarrow_n(T)$와 $\lambda^\downarrow_1(T)$는 그대로 둔다).
   - (ii) 모든 $x \in E$에서 $\langle Tx, x \rangle \ge 0$이면 $\lambda^\downarrow_k(S) \le \lambda^\downarrow_k(S + T)$이고 $\lambda^\uparrow_k(S) \le \lambda^\uparrow_k(S + T)$이다.
   - (iii) $r$이 실수이고 모든 $x \in E$에서 $|\langle Tx, x \rangle| \le r \lVert x \rVert^2$이면 $|\lambda^\downarrow_k(S + T) - \lambda^\downarrow_k(S)| \le r$이다.
3. (계수가 작은 사상을 더하기) 모든 $x \in E$에서 $\langle Tx, x \rangle \ge 0$이고 $r$이 $\operatorname{rank} T \le r$인 정수라 하자. $k \ge 1$이고 $k + r \le n$인 모든 정수 $k$에서
   $$
   \begin{aligned}
   \lambda^\downarrow_{k + r}(S + T) &\le \lambda^\downarrow_k(S), \\
   \lambda^\uparrow_k(S + T) &\le \lambda^\uparrow_{k + r}(S)
   \end{aligned}
   $$
   이다.
:::

:::english
The ordered eigenvalues $\lambda^\downarrow_k$, $\lambda^\uparrow_k$, self-adjoint maps, the rank, and the sum $S + T$ are as in the entries on those notions. Let $E$ be a finite-dimensional inner product space, $n = \dim E \ge 1$, and let $S, T : E \to E$ be self-adjoint. Then $S + T$ is self-adjoint, and the following hold.

1. (**Weyl's inequalities**) If $i$, $j$ are natural numbers with $i + j - 1 \le n$, then
   $$
   \begin{aligned}
   \lambda^\downarrow_{i + j - 1}(S + T) &\le \lambda^\downarrow_i(S) + \lambda^\downarrow_j(T), \\
   \lambda^\uparrow_{i + j - 1}(S + T) &\ge \lambda^\uparrow_i(S) + \lambda^\uparrow_j(T).
   \end{aligned}
   $$
2. (Eigenvalues with the same index) The following hold for all $k$ with $1 \le k \le n$.
   - (i) $\lambda^\downarrow_k(S) + \lambda^\downarrow_n(T) \le \lambda^\downarrow_k(S + T) \le \lambda^\downarrow_k(S) + \lambda^\downarrow_1(T)$. Both inequalities remain true if every $\lambda^\downarrow_k$ of the $k$th eigenvalue is replaced by $\lambda^\uparrow_k$ (while $\lambda^\downarrow_n(T)$ and $\lambda^\downarrow_1(T)$ are kept).
   - (ii) If $\langle Tx, x \rangle \ge 0$ for all $x \in E$, then $\lambda^\downarrow_k(S) \le \lambda^\downarrow_k(S + T)$ and $\lambda^\uparrow_k(S) \le \lambda^\uparrow_k(S + T)$.
   - (iii) If $r$ is a real number with $|\langle Tx, x \rangle| \le r \lVert x \rVert^2$ for all $x \in E$, then $|\lambda^\downarrow_k(S + T) - \lambda^\downarrow_k(S)| \le r$.
3. (Adding a map of small rank) Suppose that $\langle Tx, x \rangle \ge 0$ for all $x \in E$ and that $r$ is an integer with $\operatorname{rank} T \le r$. Then for all integers $k$ with $k \ge 1$ and $k + r \le n$
   $$
   \begin{aligned}
   \lambda^\downarrow_{k + r}(S + T) &\le \lambda^\downarrow_k(S), \\
   \lambda^\uparrow_k(S + T) &\le \lambda^\uparrow_{k + r}(S).
   \end{aligned}
   $$
:::

## 직관

두 사상의 고유벡터가 서로 다르면 합의 고윳값은 고윳값의 합이 아닙니다. 그래도 이차식은 더해집니다. $S$의 이차식이 $\lambda^\downarrow_i(S) \lVert x \rVert^2$ 이하인 부분공간은 차원이 $n - i + 1$이고, $T$의 이차식이 $\lambda^\downarrow_j(T) \lVert x \rVert^2$ 이하인 부분공간은 차원이 $n - j + 1$입니다. 두 부분공간의 교집합에서는 합의 이차식이 두 수의 합 이하이고, 교집합의 차원이 $n - (i + j - 1) + 1$ 이상이므로 $i + j - 1$번째 고윳값이 어림됩니다. 번호 $i + j - 1$은 이렇게 두 번 잃은 차원을 더한 것입니다.

이차식이 $0$ 이상인 사상을 더하면 어떤 고윳값도 작아지지 않습니다. 그 사상의 계수가 $1$이면 큰 쪽부터 셀 때 둘째부터의 고윳값은 커지더라도 바로 앞 번호의 옛 고윳값을 넘지 못합니다. 그래프에 변을 하나 더하는 일이 라플라스 사상에서는 바로 이 경우입니다. 더해지는 이차식이 $(f(x) - f(y))^2$ 하나이기 때문입니다.

## 증명

:::idea
쿠란트–피셔 정리의 (3)이 주는 두 부분공간의 교집합에서 이차식을 더한다. 나머지는 $j = 1$인 경우와, $T$의 $r + 1$번째 고윳값이 $0$인 경우이다.
:::

:::hint
(1)의 둘째 부등식은 첫째 부등식을 $-S$와 $-T$에 쓴 것입니다.
:::

:::hint
(3)에서 $T$의 $0$이 아닌 고윳값은 되풀이를 세어 몇 개입니까?
:::

:::proof
$S + T$가 자기수반이라는 것은 자기수반사상과 대칭행렬의 (4)이다. 또 모든 $x \in E$에서 $\langle (S + T)x, x \rangle = \langle Sx, x \rangle + \langle Tx, x \rangle$이다.

**(1).** [[courant-fischer-theorem|쿠란트–피셔 정리]]의 (3)에 의해, 차원이 $n - i + 1$이고 그 위에서 $\langle Sx, x \rangle \le \lambda^\downarrow_i(S) \lVert x \rVert^2$인 부분공간 $W$와, 차원이 $n - j + 1$이고 그 위에서 $\langle Tx, x \rangle \le \lambda^\downarrow_j(T) \lVert x \rVert^2$인 부분공간 $W'$이 있다. 같은 정리의 (1)에 의해
$$
\begin{aligned}
&\dim(W \cap W') \\
&\ge (n - i + 1) + (n - j + 1) - n \\
&= n - (i + j - 1) + 1
\end{aligned}
$$
이다. $x \in W \cap W'$이면 $\langle (S + T)x, x \rangle \le (\lambda^\downarrow_i(S) + \lambda^\downarrow_j(T)) \lVert x \rVert^2$이므로, 같은 정리의 (3)을 $S + T$와 번호 $i + j - 1$에 쓰면 첫째 부등식이다.

크기순 고윳값의 (4)의 (ii)에 의해 $\lambda^\downarrow_k(-S) = -\lambda^\uparrow_k(S)$이고 $T$, $S + T$에서도 그렇다. 첫째 부등식을 $-S$와 $-T$에 쓰면 $-\lambda^\uparrow_{i+j-1}(S + T) \le -\lambda^\uparrow_i(S) - \lambda^\uparrow_j(T)$이다.

**(2).** (i) 오른쪽 부등식은 (1)의 첫째 부등식에서 $i = k$, $j = 1$인 것이다. 이것을 $S + T$와 $-T$에 쓰면 $\lambda^\downarrow_k(S) \le \lambda^\downarrow_k(S + T) + \lambda^\downarrow_1(-T)$이고, $\lambda^\downarrow_1(-T) = -\lambda^\uparrow_1(T) = -\lambda^\downarrow_n(T)$이므로 왼쪽 부등식이다. 두 부등식이 모든 번호에서 성립하므로 $k$를 $n + 1 - k$로 바꾸면 $\lambda^\uparrow_k$의 부등식이다.

(ii) 크기순 고윳값의 (3)에 의해 $\lambda^\downarrow_n(T)$는 단위벡터에서 $\langle Tx, x \rangle$의 최솟값이므로 $\lambda^\downarrow_n(T) \ge 0$이다. (i)의 왼쪽 부등식을 쓰면 된다. (iii) 같은 까닭으로 $-r \le \lambda^\downarrow_n(T)$이고 $\lambda^\downarrow_1(T) \le r$이므로 (i)에서 나온다.

**(3).** $r \ge \operatorname{rank} T \ge 0$이다. (2)의 (ii)의 증명에서처럼 $T$의 고윳값은 모두 $0$ 이상이다. 크기순 고윳값의 (2)의 (i)과 [[rank-nullity-theorem|차원 정리]]에 의해 $\lambda^\downarrow_l(T) = 0$인 $l$의 개수는 $\dim \operatorname{Ker} T = n - \operatorname{rank} T$이다. 그러므로 $0$이 아닌 고윳값은 처음 $\operatorname{rank} T$개이고, $r + 1 \le k + r \le n$이므로 $\lambda^\downarrow_{r+1}(T) = 0$이다. (1)의 첫째 부등식에 $i = k$, $j = r + 1$을 넣으면 $\lambda^\downarrow_{k+r}(S + T) \le \lambda^\downarrow_k(S)$이다. 이것을 번호 $n + 1 - k - r$에 쓰면($1 \le n + 1 - k - r$이고 $(n + 1 - k - r) + r = n + 1 - k \le n$이다) $\lambda^\downarrow_{n+1-k}(S + T) \le \lambda^\downarrow_{n+1-(k+r)}(S)$이고, 이것이 둘째 부등식이다.
:::

## 예시와 반례

:::example[같은 축을 가진 두 사상]
$\mathbb{R}^2$에서 $S(x, y) = (3x, y)$, $T(x, y) = (0, 5y)$이면 $S + T$는 $(3x, 6y)$로 보내는 사상이고 큰 고윳값은 $6$입니다. $\lambda^\downarrow_1(S) + \lambda^\downarrow_1(T) = 3 + 5 = 8$이므로 (1)은 $6 \le 8$입니다. 축이 같아도 큰 고윳값이 놓인 축이 다르면 등호가 아닙니다. (3)은 $\operatorname{rank} T = 1$에서 $\lambda^\downarrow_2(S + T) = 3 \le \lambda^\downarrow_1(S) = 3$이고 여기서는 등호입니다.
:::

:::example[그래프에 변을 하나 더하기]
꼭짓점 $1, 2, 3$과 변 $\{1, 2\}$, $\{2, 3\}$인 그래프의 라플라스 사상의 고윳값은 작은 것부터 $0, 1, 3$입니다. 변 $\{1, 3\}$을 더한 완전그래프에서는 $0, 3, 3$입니다. 더해진 사상 $T$의 이차식은 $(f(1) - f(3))^2$이고 $Tf$는 $(f(1) - f(3))(1, 0, -1)$이라 계수가 $1$입니다. (2)의 (ii)와 (3)을 합치면
$$
\begin{gathered}
0 \le 0 \le 1, \qquad 1 \le 3 \le 3, \\
3 \le 3
\end{gathered}
$$
입니다. 가운데 고윳값이 $1$에서 $3$으로 올랐지만 다음 자리의 옛 고윳값 $3$을 넘지 않았습니다.
:::

:::counterexample[계수가 1 인 사상의 이차식이 0 이상이 아닐 때]
$E = \mathbb{R}^2$, $S = 0$이고 $T(x, y) = (-x, 0)$이면 $\operatorname{rank} T = 1$이지만 $\lambda^\uparrow_1(S + T) = -1$은 $\lambda^\uparrow_1(S) = 0$보다 작습니다. (2)의 (ii)에는 이차식이 $0$ 이상이라는 가정이 필요합니다.
:::

:::counterexample[번호를 밀지 않은 부등식]
$\mathbb{R}^2$에서 $S(x, y) = (x, 0)$, $T(x, y) = (0, y)$이면 $S + T$는 항등함수이고 $\lambda^\downarrow_2(S + T) = 1$이지만 $\lambda^\downarrow_2(S) + \lambda^\downarrow_2(T) = 0$입니다. (1)에서 $i = j = 2$이면 왼쪽 번호가 $3$이라 $n = 2$에서는 쓸 수 없습니다.
:::

## 확인 질문

:::check[$T = bi$이면 (2)의 (i)은 무엇인가?]
$\lambda^\downarrow_n(T) = \lambda^\downarrow_1(T) = b$이므로 양쪽 어림이 같아져 $\lambda^\downarrow_k(S + bi) = \lambda^\downarrow_k(S) + b$입니다. 크기순 고윳값의 (4)에서 $c = 1$인 경우와 같습니다.
:::

:::check[(3)에서 $r = 0$이면 무엇인가? $r = n$이면?]
$r = 0$이면 $\operatorname{rank} T = 0$이라 $T = 0$이고, (3)은 $\lambda^\downarrow_k(S) \le \lambda^\downarrow_k(S)$입니다. $r = n$이면 $k + r \le n$인 $k \ge 1$이 없으므로 (3)은 아무 부등식도 주지 않습니다.
:::
