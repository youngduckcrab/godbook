---
title: 볼록 부등식계의 양자택일
title_en: Theorem of the Alternative for Convex Inequalities
aliases: [볼록함수의 양자택일 정리, 볼록 고르당 정리, 유한개 볼록함수의 최소최대 정리, convex theorem of the alternative, convex Gordan theorem, minimax theorem for finitely many convex functions]
kind: theorem
field: optimization
msc: ["90C25", "52A41"]
level: undergrad
summary: "볼록집합 위의 볼록함수 유한개가 한 점에서 모두 음수가 되거나, 0 이상이고 모두 0 은 아닌 계수로 만든 일차결합이 그 볼록집합 전체에서 0 이상이거나 둘 가운데 정확히 하나가 성립한다. 받침 초평면 정리로 증명한다. 따름으로 함수들의 최댓값의 하한이 가중평균의 하한 가운데 가장 큰 것과 같다는 것을 얻고, 일차함수에서는 고르당 정리가 나온다."
requires: [set, real-number-arithmetic, order-properties-of-reals, upper-bound-and-supremum, infimum-exists, maximum-of-finite-set, finite-sum-of-reals, matrix, transpose, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, interior-and-closure, convex-set, convex-function, componentwise-order-on-rn, supporting-hyperplane-theorem, gordan-theorem, matrix-game]
proof: full
sources:
  - ref: khademi-azarshab-duality-zoo
    loc: "6.2 Complementarity and alternatives, Property 6.5, p.19; 4.2 Weak duality and saddle points, Property 4.9 뒤의 문단, p.10"
    checked: original
    note: "Property 6.5 는 행렬로 적은 네 쌍의 연립부등식에서 각 쌍의 정확히 하나가 해를 갖는다는 진술이고, 그 가운데 고르당의 쌍이 이 항목의 (3)에서 b = 0 인 경우이다. (1)은 일차함수를 볼록함수로, 공간 전체를 볼록집합으로 바꾼 것이다. p.10 의 문단은 라그랑지언의 하한과 상한을 바꾸어도 값이 같을 조건으로, 콤팩트 볼록집합 위에서 시온의 최소최대 정리를 인용한다. 이 항목의 (2)는 함수가 유한개이고 가중치가 합이 1 인 음이 아닌 벡터인 경우이며 볼록집합이 콤팩트라고 가정하지 않는다. 이 항목의 증명은 출처의 것이 아니다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $K$는 $\mathbb{R}^n$의 공집합이 아닌 [[convex-set|볼록집합]]이며 $f_1, \dots, f_m : K \to \mathbb{R}$는 [[convex-function|볼록함수]]이다. 벡터 사이의 $\le$와 $<$는 [[componentwise-order-on-rn|성분별 순서]]이고 영벡터는 $0$으로 쓴다. $\operatorname{Mix}_m$은 [[matrix-game|행렬 게임]]의 것으로, 성분이 $0$ 이상이고 합이 $1$인 $\lambda \in \mathbb{R}^m$ 전체의 집합이다. 하한과 최댓값은 [[upper-bound-and-supremum|상계와 상한 항목]]의 것이다.

1. (양자택일) 다음 둘 가운데 정확히 하나가 성립한다.
   - (가) 모든 $i \in \{1, \dots, m\}$에서 $f_i(x) < 0$인 $x \in K$가 있다.
   - (나) $\lambda \ge 0$, $\lambda \ne 0$이고 모든 $x \in K$에서
     $$
     \sum_{i=1}^{m} \lambda_i f_i(x) \ge 0
     $$
     인 $\lambda \in \mathbb{R}^m$이 있다.

   (나)가 성립하면 그런 $\lambda$를 $\operatorname{Mix}_m$에서 잡을 수 있다.
2. (유한개 함수의 최소최대) $x \in K$에서 $\varphi(x) = \max\{f_1(x), \dots, f_m(x)\}$라 하고, $\lambda \in \operatorname{Mix}_m$에 대하여
   $$
   E_\lambda = \Bigl\{\sum_{i=1}^{m} \lambda_i f_i(x) : x \in K\Bigr\}
   $$
   라 하자.
   - (i) $\{\varphi(x) : x \in K\}$가 아래로 유계인 것은 정확히 $E_\lambda$가 아래로 유계인 $\lambda \in \operatorname{Mix}_m$이 있을 때이다.
   - (ii) 이때 $v = \inf\,\{\varphi(x) : x \in K\}$라 하면, $E_\lambda$가 아래로 유계인 모든 $\lambda \in \operatorname{Mix}_m$에서 $\inf E_\lambda \le v$이고, $\inf E_\lambda = v$인 $\lambda \in \operatorname{Mix}_m$이 있다. 곧 $v$는 이런 $\lambda$에 대한 $\inf E_\lambda$ 가운데 최댓값이다. $\varphi(x) = v$인 $x \in K$는 없을 수 있다.
3. (일차함수의 경우) $A$가 $m \times n$ [[matrix|행렬]]이고 $b \in \mathbb{R}^m$이면 다음 둘 가운데 정확히 하나가 성립한다.
   - (가) $Ax < b$인 $x \in \mathbb{R}^n$이 있다.
   - (나) $\lambda \ge 0$, $\lambda \ne 0$, $A^T\lambda = 0$, $\langle b, \lambda \rangle \le 0$인 $\lambda \in \mathbb{R}^m$이 있다.

   $b = 0$이면 이것은 행렬 $A^T$에 쓴 [[gordan-theorem|고르당 정리]]의 (1)이다.
:::

:::english
$n$, $m$ are natural numbers, $K$ is a nonempty convex subset of $\mathbb{R}^n$, and $f_1, \dots, f_m : K \to \mathbb{R}$ are convex functions. The relations $\le$ and $<$ between vectors are the componentwise order, and the zero vector is written $0$. $\operatorname{Mix}_m$ is that of the entry on matrix games, the set of all $\lambda \in \mathbb{R}^m$ whose components are at least $0$ and have sum $1$. Infima and maxima are those of the entry on upper bounds and suprema.

1. (The alternative) Exactly one of the following two holds.
   - (a) There is $x \in K$ with $f_i(x) < 0$ for all $i \in \{1, \dots, m\}$.
   - (b) There is $\lambda \in \mathbb{R}^m$ with $\lambda \ge 0$, $\lambda \ne 0$ and
     $$
     \sum_{i=1}^{m} \lambda_i f_i(x) \ge 0
     $$
     for all $x \in K$.

   If (b) holds, such a $\lambda$ can be taken in $\operatorname{Mix}_m$.
2. (Minimax for finitely many functions) For $x \in K$ put $\varphi(x) = \max\{f_1(x), \dots, f_m(x)\}$, and for $\lambda \in \operatorname{Mix}_m$ put
   $$
   E_\lambda = \Bigl\{\sum_{i=1}^{m} \lambda_i f_i(x) : x \in K\Bigr\}.
   $$
   - (i) $\{\varphi(x) : x \in K\}$ is bounded below exactly when there is $\lambda \in \operatorname{Mix}_m$ for which $E_\lambda$ is bounded below.
   - (ii) In this case let $v = \inf\,\{\varphi(x) : x \in K\}$. Then $\inf E_\lambda \le v$ for every $\lambda \in \operatorname{Mix}_m$ for which $E_\lambda$ is bounded below, and there is $\lambda \in \operatorname{Mix}_m$ with $\inf E_\lambda = v$. That is, $v$ is the maximum of $\inf E_\lambda$ over such $\lambda$. There may be no $x \in K$ with $\varphi(x) = v$.
3. (Linear functions) If $A$ is an $m \times n$ matrix and $b \in \mathbb{R}^m$, exactly one of the following two holds.
   - (a) There is $x \in \mathbb{R}^n$ with $Ax < b$.
   - (b) There is $\lambda \in \mathbb{R}^m$ with $\lambda \ge 0$, $\lambda \ne 0$, $A^T\lambda = 0$ and $\langle b, \lambda \rangle \le 0$.

   If $b = 0$, this is (1) of Gordan's theorem applied to the matrix $A^T$.
:::

## 직관

여러 사람이 함께 쓸 물건의 자리 $x$를 고른다고 해 봅시다. $f_i(x)$는 $i$번째 사람의 불만이고, 음수이면 만족한다는 뜻입니다. 모두를 만족시키는 자리가 없다면 그 까닭을 한 줄로 보일 수 있을까요? (1)은 불만이 볼록함수일 때 그렇다고 말합니다. 사람마다 $0$ 이상의 무게 $\lambda_i$를 알맞게 주면, 무게를 곱해 더한 불만이 어느 자리에서도 음수가 되지 않습니다. 이 무게가 "모두를 만족시킬 수 없다"는 증명서입니다. 증명서가 있으면 정말로 그런 자리가 없다는 것은 바로 보입니다. 모두가 음수이면 무게를 곱해 더한 값도 음수이기 때문입니다.

어려운 쪽은 증명서가 늘 있다는 것이고, 여기에 볼록이 쓰입니다. 불만을 좌표로 하는 공간 $\mathbb{R}^m$에서, 어떤 자리가 이룰 수 있는 불만보다 모든 성분이 큰 점을 모으면 볼록집합이 됩니다. 모두를 만족시키는 자리가 없다는 것은 원점이 이 집합에 들지 않는다는 말이고, 볼록집합에 들지 않는 점은 초평면으로 떼어 놓을 수 있습니다. 그 초평면의 법선이 무게입니다.

(2)는 가장 불만이 큰 사람의 불만을 되도록 줄이는 문제입니다. 그 하한 $v$는 무게를 하나 정해 두고 가중평균을 줄여서 얻는 하한들 가운데 가장 큰 것과 같습니다. 무게를 어떻게 잡아도 $v$를 넘지 못하고, 잘 잡으면 $v$에 닿습니다.

## 증명

:::idea
모든 $i$에서 $f_i(x) < u_i$인 $x \in K$가 있는 $u \in \mathbb{R}^m$을 모은 집합 $S$는 볼록이고, (가)가 거짓이면 $0 \notin S$이다. 받침 초평면 정리로 $0$을 지나고 $S$를 한쪽에 두는 초평면을 얻는다. $S$는 성분을 키우는 쪽으로 열려 있으므로 그 법선의 성분은 모두 부호가 같다.
:::

:::hint
$S$의 원소의 한 성분을 아무리 키워도 $S$에 남습니다. 모든 $u \in S$에서 $\langle \lambda, u \rangle \ge 0$이라면 $\lambda$의 성분의 부호는 어떻게 됩니까?
:::

:::hint
(2)는 $f_i$에서 상수 $v$를 뺀 함수들에 (1)을 쓰면 됩니다. (3)에서는 일차함수가 $\mathbb{R}^n$ 전체에서 어떤 수 이상이려면 상수여야 합니다.
:::

:::proof
**(1). 둘이 함께 성립하지 않는다.** (가)의 $x$와 (나)의 $\lambda$가 있다고 하자. $i$번째 성분이 $-f_i(x)$인 벡터는 모든 성분이 양수이고 $\lambda \ge 0$, $\lambda \ne 0$이므로, 성분별 순서의 (5)의 (ii)에 의해 $\sum_{i=1}^{m} \lambda_i(-f_i(x)) > 0$이다. 이것은 (나)와 모순이다.

**(1). 적어도 하나가 성립한다.** (가)가 거짓이라 하고
$$
\begin{aligned}
&S = \{u \in \mathbb{R}^m : \\
&\quad \text{모든 } i \text{에서 } f_i(x) < u_i \text{인} \\
&\quad x \in K \text{가 있다}\}
\end{aligned}
$$
라 하자. $S$는 볼록이다. 실제로 $u, u' \in S$이고 그 조건을 만족하는 점이 $x, x' \in K$이며 $0 \le t \le 1$이면, $x'' = (1 - t)x + tx' \in K$이고 $f_i$가 볼록이므로
$$
\begin{aligned}
f_i(x'') &\le (1 - t)f_i(x) + tf_i(x') \\
&< (1 - t)u_i + tu_i'
\end{aligned}
$$
이다. 둘째 부등호는 $1 - t$와 $t$가 $0$ 이상이고 적어도 하나는 양수이기 때문이다. (가)가 거짓이므로 $0 \notin S$이고, 따라서 $0 \notin \operatorname{Int} S$이다([[interior-and-closure|내부와 폐포]]의 (1)). [[supporting-hyperplane-theorem|받침 초평면 정리]]의 (2)에 의해 모든 $u \in S$에서 $\langle a, u \rangle \le \langle a, 0 \rangle = 0$인 $a \in \mathbb{R}^m$, $a \ne 0$이 있다. $\lambda = -a$로 두면 $\lambda \ne 0$이고 모든 $u \in S$에서
$$
\langle \lambda, u \rangle \ge 0
$$
이다. 이 부등식을 (다)라 하자.

$K$의 점 $x_0$을 하나 잡고 $u^0$을 $i$번째 성분이 $f_i(x_0) + 1$인 벡터라 하자. $k \in \{1, \dots, m\}$이고 $s \ge 0$이면 $u^0 + se_k \in S$이므로 (다)에 의해 $\langle \lambda, u^0 \rangle + s\lambda_k \ge 0$이다. $\lambda_k < 0$이면 $s = (\langle \lambda, u^0 \rangle + 1)(-\lambda_k)^{-1}$에서 왼쪽이 $-1$이 되어 모순이다(이 $s$는 (다)에 의해 양수이다). 따라서 $\lambda \ge 0$이다.

이제 $x \in K$이고 $\varepsilon > 0$이면 $i$번째 성분이 $f_i(x) + \varepsilon$인 벡터는 $S$에 든다. (다)에 의해
$$
\sum_{i=1}^{m} \lambda_i f_i(x) + \varepsilon \sum_{i=1}^{m} \lambda_i \ge 0
$$
이다. 이것이 모든 $\varepsilon > 0$에서 성립하므로 $\sum_{i=1}^{m} \lambda_i f_i(x) \ge 0$이다. 곧 (나)가 성립한다.

(나)의 $\lambda$는 성분이 $0$ 이상이고 적어도 하나가 양수이므로 $\sigma = \sum_{i=1}^{m} \lambda_i > 0$이다. $\sigma^{-1}\lambda$는 $\operatorname{Mix}_m$의 원소이고 (나)의 부등식을 만족한다.

**(2).** $\lambda \in \operatorname{Mix}_m$이고 $x \in K$이면 $f_i(x) \le \varphi(x)$이고 $\lambda_i \ge 0$이며 $\lambda_i$의 합이 $1$이므로
$$
\sum_{i=1}^{m} \lambda_i f_i(x) \le \varphi(x)
$$
이다. 따라서 $E_\lambda$가 아래로 유계이면 $\inf E_\lambda$는 $\{\varphi(x) : x \in K\}$의 하계이다. 이 집합은 아래로 유계이고 $\inf E_\lambda \le v$이다.

거꾸로 $\{\varphi(x) : x \in K\}$가 아래로 유계라 하자. $K \ne \emptyset$이므로 [[infimum-exists|하한의 존재]]의 (4)에 의해 $v$가 있다. $x$에서의 값이 $f_i(x) - v$인 함수 $m$개는 볼록이다(볼록함수의 (2)의 (i)과 (5)의 (i)). 모든 $i$에서 $f_i(x) - v < 0$인 $x \in K$가 있다면 [[maximum-of-finite-set|유한집합의 최댓값]]의 (5)에 의해 $\varphi(x) < v$이고, 이것은 $v$가 하계라는 것과 모순이다. 따라서 이 함수들에 대하여 (1)의 (나)가 성립하고, 모든 $x \in K$에서 $\sum_{i=1}^{m} \lambda_i(f_i(x) - v) \ge 0$, 곧 $\sum_{i=1}^{m} \lambda_i f_i(x) \ge v$인 $\lambda \in \operatorname{Mix}_m$이 있다. $E_\lambda$는 아래로 유계이고 $\inf E_\lambda \ge v$이다. 앞의 결과와 합하면 $\inf E_\lambda = v$이다. $\varphi$가 $v$를 값으로 갖지 않는 예는 아래 '최댓값의 하한에 닿지 않는 두 함수'에 있다.

**(3).** $K = \mathbb{R}^n$이고 $A$의 $i$번째 행이 $r_i$일 때 $f_i(x) = \langle r_i, x \rangle - b_i$라 하자. $f_i$는 아핀 함수이므로 볼록이고, (1)의 (가)는 $Ax < b$인 $x$가 있다는 것이다. 또
$$
\begin{aligned}
\sum_{i=1}^{m} \lambda_i f_i(x) &= \langle \lambda, Ax \rangle - \langle \lambda, b \rangle \\
&= \langle A^T\lambda, x \rangle - \langle b, \lambda \rangle
\end{aligned}
$$
이다([[standard-inner-product|표준내적]]의 (4)). $A^T\lambda = 0$이고 $\langle b, \lambda \rangle \le 0$이면 이 값은 모든 $x$에서 $0$ 이상이다. 거꾸로 이 값이 모든 $x \in \mathbb{R}^n$에서 $0$ 이상이라 하고 $w = A^T\lambda$라 하자. $x = 0$에서 $\langle b, \lambda \rangle \le 0$이다. $x = -sw$에서 $-s\lVert w \rVert^2 \ge \langle b, \lambda \rangle$가 모든 $s > 0$에서 성립하므로 $w = 0$이다. $w \ne 0$이면 $s$를 크게 잡아 왼쪽을 오른쪽보다 작게 할 수 있기 때문이다. 따라서 (1)의 (나)는 (3)의 (나)와 같은 말이다.

$b = 0$이라 하자. $n \times m$ 행렬 $A^T$에 쓴 고르당 정리의 (1)의 (가)는 $A^T\lambda = 0$, $\lambda \ge 0$, $\lambda \ne 0$인 $\lambda$가 있다는 것이고, (나)는 $Ay > 0$인 $y \in \mathbb{R}^n$이 있다는 것이다. $y = -x$로 두면 뒤의 것은 $Ax < 0$인 $x$가 있다는 것과 같다. 곧 (3)의 두 조건이 차례를 바꾸어 나온다.
:::

## 예시와 반례

:::example[무게가 하나로 정해지는 두 포물선]
$K = \mathbb{R}$에서 $f_1(x) = (x - 1)^2 - 1$, $f_2(x) = (x + 1)^2 - 1$이라 합시다. $f_1(x) < 0$인 것은 $0 < x < 2$일 때이고 $f_2(x) < 0$인 것은 $-2 < x < 0$일 때이므로 (가)는 거짓입니다. (나)의 무게를 찾아봅시다. $\lambda \in \operatorname{Mix}_2$이면
$$
\begin{aligned}
&\lambda_1 f_1(x) + \lambda_2 f_2(x) \\
&\quad = x^2 - 2(\lambda_1 - \lambda_2)x
\end{aligned}
$$
이고, 이것이 모든 $x$에서 $0$ 이상인 것은 $\lambda_1 = \lambda_2 = \tfrac{1}{2}$일 때뿐입니다. $f_1$과 $f_2$의 최댓값의 하한은 $0$이고 $x = 0$에서 닿습니다. (2)의 $v = 0$과 $E_\lambda$의 하한 $0$이 같습니다.
:::

:::example[최댓값의 하한에 닿지 않는 두 함수]
$K = \mathbb{R}$에서 $f_1(x) = \exp(x)$, $f_2(x) = x$라 합시다. 모든 $x$에서 $\varphi(x) \ge \exp(x) > 0$이고, $x \le 0$이면 $\varphi(x) = \exp(x)$이므로 $v = 0$이지만 $\varphi(x) = 0$인 $x$는 없습니다. 무게는 $\lambda = (1, 0)$입니다. $E_\lambda = \{\exp(x) : x \in \mathbb{R}\}$의 하한이 $0$입니다. $\lambda_2 > 0$이면 $x$를 작게 할 때 $\lambda_1\exp(x) + \lambda_2x$가 아래로 유계가 아니므로 다른 무게는 쓸 수 없습니다.
:::

:::counterexample[볼록이 아닌 두 함수]
$K = [-1, 1]$에서 $f_1(x) = -x^2 - 2x$, $f_2(x) = -x^2 + 2x$라 합시다. $-1 \le x < 0$이면 $f_1(x) = -x(x + 2) > 0$이고, $0 < x \le 1$이면 $f_2(x) = x(2 - x) > 0$이며, $x = 0$에서 둘 다 $0$입니다. 그래서 (가)는 거짓입니다. (나)가 성립한다면 $x = 1$에서 $-3\lambda_1 + \lambda_2 \ge 0$이고 $x = -1$에서 $\lambda_1 - 3\lambda_2 \ge 0$입니다. 더하면 $-2(\lambda_1 + \lambda_2) \ge 0$이므로 $\lambda = 0$이어야 합니다. 두 함수가 볼록이 아니어서 (가)와 (나)가 모두 거짓입니다.
:::

:::counterexample[(가)의 부등호를 $\le$로 바꾸면]
(가)를 "모든 $i$에서 $f_i(x) \le 0$인 $x \in K$가 있다"로 바꾸면 둘이 함께 성립할 수 있습니다. $K = \mathbb{R}$, $m = 1$, $f_1(x) = x^2$이면 $x = 0$에서 $f_1(x) \le 0$이고, $\lambda = 1$이면 $\lambda f_1(x) = x^2 \ge 0$이 모든 $x$에서 성립합니다.
:::

## 확인 질문

:::check[세 개의 일차부등식]
$x_1 < 0$, $x_2 < 0$, $x_1 + x_2 > 1$을 모두 만족하는 $x \in \mathbb{R}^2$이 없다는 것을 (3)의 (나)로 보이려면 $\lambda$를 무엇으로 잡으면 됩니까?

---

셋째 조건을 $-x_1 - x_2 < -1$로 적으면 $A$의 행은 $(1, 0)$, $(0, 1)$, $(-1, -1)$이고 $b = (0, 0, -1)$입니다. $\lambda = (1, 1, 1)$이면 $A^T\lambda = (0, 0)$이고 $\langle b, \lambda \rangle = -1 \le 0$입니다.
:::

:::check[함수가 하나이면]
$m = 1$일 때 (1)은 무엇을 말합니까? 볼록이라는 가정이 필요합니까?

---

$m = 1$이면 (나)의 $\lambda$는 양수이므로 (나)는 모든 $x \in K$에서 $f_1(x) \ge 0$이라는 말입니다. 이것은 (가)의 부정이므로 볼록이 아니어도 정확히 하나가 성립합니다. 볼록이라는 가정은 함수가 둘 이상일 때 힘을 냅니다.
:::
