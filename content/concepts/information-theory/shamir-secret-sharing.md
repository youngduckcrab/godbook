---
title: 샤미르의 비밀 나누기
title_en: Shamir's Secret Sharing
aliases: [샤미르 비밀 분산, 다항식 비밀 나누기, 라그랑주 계수, Shamir's scheme, polynomial secret sharing, Lagrange coefficients]
kind: theorem
field: information-theory
msc: ["94A62", "11T71"]
level: undergrad
summary: 유한체에서 상수항이 비밀이고 나머지 계수가 고른 차수 t − 1 이하의 다항식을 뽑아 0 이 아닌 서로 다른 n 개의 점에서의 값을 조각으로 준다. 값 t 개는 다항식을 정하므로 비밀을 되살리고, 값 t − 1 개는 비밀에 관계없이 고르게 퍼진다.
requires: [symmetric-encryption-scheme, secret-sharing-scheme, field, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, invertibility-of-vandermonde-matrix, uniform-distribution, finite-integral-domain-is-a-field, integers-modulo-n, number-of-functions]
proof: full
sources:
  - ref: veitch-stinson-non-malleable-secret-sharing
    loc: "Construction 1.1 과 그 뒤의 라그랑주 보간, p. 2–3; Theorem 1.1 과 그 증명, p. 3–4"
    checked: original
    note: "만드는 방법과 (3)의 계수가 출처에 있다. 출처는 뽑는 다항식을 차수가 k − 1 인 무작위 다항식이라 적고, 이 항목은 최고차계수가 0 인 것도 포함해 차수가 t − 1 이하라고 적는다(반례 '최고차계수를 $0$이 아니게 하기'). 출처의 y_i = f(i) 는 앞뒤의 문장에 맞추어 f(x_i) 로 읽었다. 출처는 되살아나고 감추어진다는 것의 증명을 적지 않으며, 이 항목은 체의 원소에서의 값으로 다항식이 정해진다는 사실로 증명한다. 확인 질문의 고친 조각은 출처의 Theorem 1.1 의 증명과 같은 계산이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$(t, n)$-문턱 비밀 나누기 체계와 비밀, 조각은 [[secret-sharing-scheme|문턱 비밀 나누기]]의 것이고, "균등하다"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이다. 다항식과 그 차수와 값은 [[polynomial-ring|다항식환]], [[degree-of-a-polynomial|다항식의 차수]], [[evaluation-homomorphism|대입 준동형]]의 것이다.

$1 \le t \le n$이고 $F$가 원소가 $n + 1$개 이상인 유한 [[field|체]]이며, $x_1, \dots, x_n$이 $F$의 서로 다르고 $0$이 아닌 원소라 하자. 비밀의 집합은 $F$이고 $W = (A_1, \dots, A_{t-1})$은 $F^{t-1}$에서 균등하다($t = 1$이면 $F^0$은 원소가 하나이다). 비밀 $s \in F$에 대하여
$$
f_{s,W} = s + A_1X + \cdots + A_{t-1}X^{t-1}
$$
이라 하고, $i$번째 조각을 $f_{s,W}(x_i) \in F$로 정한다. 이것을 **샤미르의 비밀 나누기**(Shamir's scheme)라 한다.

1. (문턱 체계) 샤미르의 비밀 나누기는 $(t, n)$-문턱 비밀 나누기 체계이다.
2. (모자란 조각의 분포) $J \subseteq \{1, \dots, n\}$의 원소가 $t - 1$개이면, 모든 $s \in F$에서 조각 $f_{s,W}(x_j)$($j \in J$)의 열은 $F^{t-1}$에서 균등하다.
3. (되살리는 식) $I \subseteq \{1, \dots, n\}$의 원소가 $t$개일 때 $i \in I$마다
   $$
   \lambda_i = \prod_{j \in I - \{i\}} \frac{x_j}{x_j - x_i}
   $$
   라 하면($t = 1$이면 $\lambda_i = 1$), 모든 $s \in F$와 $W$의 모든 값에서
   $$
   s = \sum_{i \in I} \lambda_i\, f_{s,W}(x_i)
   $$
   이다. $\lambda_i$는 비밀과 조각에 관계없다.
4. (조각끼리 더하기) $s, s', c \in F$이고 $w, w' \in F^{t-1}$이면 모든 $i$에서
   $$
   \begin{aligned}
   &f_{s,w}(x_i) + c f_{s',w'}(x_i) \\
   &= f_{s + cs',\, w + cw'}(x_i)
   \end{aligned}
   $$
   이다. 곧 두 비밀의 조각을 각자 더하면 두 비밀의 합의 조각이 된다.
:::

:::english
Let $1 \le t \le n$, let $F$ be a finite field with at least $n + 1$ elements, and let $x_1, \dots, x_n$ be distinct nonzero elements of $F$. The set of secrets is $F$ and $W = (A_1, \dots, A_{t-1})$ is uniform on $F^{t-1}$ ($F^0$ has one element). For a secret $s \in F$ put $f_{s,W} = s + A_1X + \cdots + A_{t-1}X^{t-1}$ and let the $i$th share be $f_{s,W}(x_i) \in F$. This is called **Shamir's scheme**.

1. (Threshold scheme) Shamir's scheme is a $(t, n)$-threshold secret sharing scheme.
2. (Distribution of too few shares) If $J \subseteq \{1, \dots, n\}$ has $t - 1$ elements, then for every $s \in F$ the family of shares $f_{s,W}(x_j)$ ($j \in J$) is uniform on $F^{t-1}$.
3. (Recovery formula) Let $I \subseteq \{1, \dots, n\}$ have $t$ elements and for $i \in I$ put $\lambda_i = \prod_{j \in I - \{i\}} \frac{x_j}{x_j - x_i}$ (so $\lambda_i = 1$ if $t = 1$). Then $s = \sum_{i \in I} \lambda_i f_{s,W}(x_i)$ for every $s \in F$ and every value of $W$. The $\lambda_i$ do not depend on the secret or the shares.
4. (Adding shares) If $s, s', c \in F$ and $w, w' \in F^{t-1}$, then $f_{s,w}(x_i) + c f_{s',w'}(x_i) = f_{s + cs', w + cw'}(x_i)$ for every $i$. Thus adding the shares of two secrets one by one gives shares of the sum of the secrets.
:::

## 직관

점 두 개를 지나는 직선은 하나입니다. 비밀을 $y$축 위의 높이로 삼고, 그 점을 지나는 직선을 무작위로 하나 긋습니다. 사람마다 직선 위의 다른 점을 하나씩 줍니다. 두 사람이 모이면 직선이 정해지고 $y$축과 만나는 높이, 곧 비밀을 읽을 수 있습니다. 한 사람만으로는 자기 점과 $y$축의 어떤 높이를 이어도 직선이 하나씩 그어지므로 모든 비밀이 똑같이 가능합니다.

세 사람이 모여야 한다면 직선 대신 차수가 $2$ 이하인 다항식을 쓰면 됩니다. 점 세 개가 그런 다항식 하나를 정하고, 점 두 개와 $y$축의 높이를 아무렇게나 정해도 다항식이 꼭 하나 있습니다. 실수의 그림으로 생각했지만 유한체에서도 같은 말이 성립하고, 유한체에서는 "무작위로 하나"를 고른 분포로 말할 수 있습니다.

조각은 체의 원소 하나이고 비밀도 그렇습니다. [[secret-sharing-scheme|문턱 비밀 나누기]]의 (3)에 의해 이보다 작은 조각은 있을 수 없습니다. 사람 수가 늘어도 체의 원소가 모자라지 않는 한 조각은 커지지 않습니다.

(4)는 비밀을 되살리지 않고도 비밀끼리 더할 수 있다는 말입니다. 여러 사람의 급여의 합처럼, 각자의 값은 감춘 채 합만 알아내는 데 쓸 수 있습니다.

## 증명

:::idea
서로 다른 $t$개의 점에서의 값은 차수가 $t - 1$ 이하인 다항식을 하나 정한다. $t$개의 점으로 조각을 준 점을 쓰면 되살리기이고, $0$과 $t - 1$개의 점을 쓰면 감추기이다.
:::

:::hint
$t - 1$개의 조각의 값과 비밀 $s$를 정했을 때, 그것을 만드는 $(A_1, \dots, A_{t-1})$은 몇 개인가?
:::

:::proof
**(2)** $J$의 원소가 $t - 1$개이고 $s \in F$, $y_j \in F$($j \in J$)라 하자. $x_j$는 $0$이 아니고 서로 다르므로 $0$과 $x_j$($j \in J$)는 서로 다른 $t$개의 점이다. [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 (2)의 (ii)에 의해, $0$이거나 차수가 $t - 1$ 이하이고 $p(0) = s$, $p(x_j) = y_j$($j \in J$)인 $p \in F[X]$가 정확히 하나 있다. $p(0)$은 상수항이므로 $p = f_{s,w}$인 $w \in F^{t-1}$이 정확히 하나이다. 따라서 조각이 $y_j$들일 확률은 $s$에 관계없이 $|F|^{-(t-1)}$이다.

**(3)** $W$의 값을 하나 정하고 $f = f_{s,W}$라 하자. $i \in I$에 대하여
$$
L_i = \prod_{j \in I - \{i\}} (x_i - x_j)^{-1}(X - x_j)
$$
는 차수가 $t - 1$이고 $L_i(x_i) = 1$이며, $k \in I - \{i\}$이면 $L_i(x_k) = 0$이다. $g = \sum_{i \in I} f(x_i)L_i$는 $0$이거나 차수가 $t - 1$ 이하이고 $x_k$($k \in I$)의 $t$개의 점에서 $f$와 값이 같으므로, [[factor-theorem-for-polynomials|인수 정리]]의 (5)에 의해 $g = f$이다. 양변의 $0$에서의 값을 보면
$$
\begin{aligned}
s &= \sum_{i \in I} f(x_i) \prod_{j \in I - \{i\}} \frac{-x_j}{x_i - x_j} \\
&= \sum_{i \in I} \lambda_i f(x_i)
\end{aligned}
$$
이다.

**(1)** (3)이 되살리기 조건이다. (2)에 의해 원소가 $t - 1$개인 묶음에서 감추기 조건이 성립하므로 문턱 비밀 나누기의 (1)에 의해 감추기 조건이 성립한다.

**(4)** 두 다항식에서 $f_{s,w} + cf_{s',w'} = f_{s+cs',\,w+cw'}$이고, 여기에 $x_i$를 대입한다.
:::

## 예시와 반례

:::example[$\mathbb{Z}_7$에서 셋 가운데 둘]
$F = \mathbb{Z}_7$, $t = 2$, $n = 3$, $x_i = [i]$이고 비밀이 $[3]$, $A_1 = [5]$이면 $f = [3] + [5]X$이고 조각은 $[8] = [1]$, $[13] = [6]$, $[18] = [4]$입니다. 첫째와 셋째 사람이 모이면 $\lambda_1 = [3]/[2] = [3][4] = [5]$, $\lambda_3 = [1]/([1] - [3]) = [1]/[5] = [3]$이므로 $[5][1] + [3][4] = [17] = [3]$입니다.
:::

:::counterexample[최고차계수를 $0$이 아니게 하기]
차수가 꼭 $t - 1$이 되도록 $A_{t-1} \ne 0$인 것만 고르게 뽑으면 감추기 조건이 깨집니다. 위의 예에서 $A_1 \ne [0]$이라 합시다. 첫째 조각이 $y$이면 $y = s + A_1$이므로 비밀은 결코 $y$가 아닙니다. 조각 하나를 가진 사람이 비밀 하나를 후보에서 지울 수 있습니다.
:::

:::counterexample[$0$에서의 값을 조각으로 주기]
어떤 $x_i$가 $0$이면 그 조각은 $f_{s,W}(0) = s$, 곧 비밀 자신입니다. $t \ge 2$이면 감추기 조건이 깨집니다. 원소가 $n$개뿐인 체에서는 $0$이 아닌 서로 다른 점 $n$개를 잡을 수 없으므로 $|F| \ge n + 1$이 필요합니다.
:::

## 확인 질문

:::check[위의 예에서 첫째 사람이 조각 $[1]$ 대신 $[2]$를 내놓으면 셋째 사람과 함께 되살린 값은 무엇인가요? 셋째 사람은 속은 것을 알 수 있나요?]
$[5][2] + [3][4] = [22] = [1]$입니다. 조각을 $\varepsilon$만큼 바꾸면 되살린 값이 $\lambda_1\varepsilon$만큼 바뀝니다. 셋째 사람의 조각만으로는 알 수 없습니다. $[1]$도 자기 조각과 어울리는 비밀이기 때문입니다. 문턱 비밀 나누기의 정의는 거짓 조각을 막아 주지 않습니다.
:::

:::check[$t = 1$일 때와 $t = n$일 때 샤미르의 비밀 나누기는 무엇인가요?]
$t = 1$이면 다항식이 상수 $s$이므로 모든 조각이 비밀 자신입니다. $t = n$이면 모두 모여야 비밀을 알 수 있고, 어느 $n - 1$개의 조각도 $F^{n-1}$에서 균등합니다. 조각을 모두 더해 되살리는 나누기와 달리 되살릴 때 조각마다 계수 $\lambda_i$를 곱합니다.
:::
