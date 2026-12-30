---
title: 1차원 역상의 예
title_en: "Examples of One-Dimensional Preimages"
aliases: ["원환면의 단면", "level sets on the torus and the disk"]
kind: proposition
field: low-dimensional-topology
msc: ["57R35", "57R50"]
level: undergrad
summary: "회전 원환면을 회전축과 나란한 평면으로 자른 단면은 정칙값에서 원 두 개, 원 한 개, 공집합 가운데 하나이다. 닫힌 원판 위에서 두 좌표의 곱이 일정한 점의 집합은 정칙값에서 닫힌구간 두 개이거나 공집합이고, 임계값에서는 1차원 다양체가 아니다."
requires: [preimage-examples, sard-theorem-examples, regular-value-of-a-smooth-map, preimage-of-a-regular-value, preimage-in-a-manifold-with-boundary, manifold-with-boundary, smooth-map-on-a-subset, closed-one-manifold-is-a-circle, boundary-points-of-a-one-manifold, connected-component, connected-subsets-of-reals, continuous-image-of-connected, union-of-connected-sets, smooth-manifold-examples]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "9.4절 Compact 1-manifolds, Proposition 9.14 (p.188); Proposition 2.25 (p.63)"
    checked: original
    note: "콤팩트 연결 1차원 다양체의 분류가 있는 곳이다. (1)의 (i), (ii)의 원과 (2)의 (i)의 호가 그 분류의 두 경우이다. 정의역에 경계가 있을 때 사상과 경계로의 제한에 모두 조건을 두는 것은 Proposition 2.25 에 있고, 반례 '경계로 제한한 사상의 정칙값도 확인해야 한다'가 그 조건을 다룬다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정칙값과 임계값은 정의역에 경계가 없으면 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 것이고, 경계가 있으면 [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]]의 것이다. $T$는 [[preimage-examples|정칙값의 역상의 예]]의 (3)의 원환면
$$
\begin{aligned}
&T = \{x \in \mathbb{R}^3 : \\
&\quad (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}
\end{aligned}
$$
이고, $D = \{x \in \mathbb{R}^2 : \lVert x \rVert \le 1\}$, $\mathbb{S}^1 = \{x \in \mathbb{R}^2 : \lVert x \rVert = 1\}$이다. 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이다. "원"은 $\mathbb{S}^1$과 매끄럽게 미분동형인 집합을, "호"는 $[0, 1]$과 매끄럽게 미분동형인 집합을 뜻한다. 다음이 성립한다.

1. (원환면을 평면으로 자르기) $f : T \to \mathbb{R}$를 $f(x) = x_1$로 정하면 $f$의 임계값은 $-3$, $-1$, $1$, $3$이다. $c$가 실수이고 $F_c = \{x \in T : x_1 = c\}$라 하자.
   - (i) $|c| < 1$이면 $F_c$의 연결 성분은 정확히 두 개이고 둘 다 원이다.
   - (ii) $1 < |c| < 3$이면 $F_c$는 원이다.
   - (iii) $|c| = 3$이면 $F_c$는 한 점이고, $|c| > 3$이면 $F_c = \emptyset$이다.
2. (원판에서 두 좌표의 곱) $g : D \to \mathbb{R}$를 $g(x) = x_1x_2$로 정하자. $g$의 임계값은 $0$ 하나이고, $g|_{\mathbb{S}^1}$의 임계값은 $-\frac{1}{2}$과 $\frac{1}{2}$이다. $c$가 실수이고 $G_c = \{x \in D : x_1x_2 = c\}$라 하자.
   - (i) $0 < |c| < \frac{1}{2}$이면 $G_c$의 연결 성분은 정확히 두 개이고 둘 다 호이다. $\operatorname{bdry} G_c = G_c \cap \mathbb{S}^1$의 원소는 네 개이다.
   - (ii) $|c| > \frac{1}{2}$이면 $G_c = \emptyset$이다.
   - (iii) $|c| = \frac{1}{2}$이면 $G_c$는 $\mathbb{S}^1$의 두 점으로 이루어진 집합이다.
   - (iv) $G_0$은 두 선분 $\{(t, 0) : -1 \le t \le 1\}$과 $\{(0, t) : -1 \le t \le 1\}$의 합집합이고, 경계가 있는 $1$차원 다양체가 아니다.
:::

:::english
Let $T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$, $D = \{x \in \mathbb{R}^2 : \lVert x \rVert \le 1\}$ and $\mathbb{S}^1 = \{x \in \mathbb{R}^2 : \lVert x \rVert = 1\}$. A "circle" is a set smoothly diffeomorphic to $\mathbb{S}^1$, and an "arc" is a set smoothly diffeomorphic to $[0, 1]$.

1. (Cutting the torus by planes) Let $f : T \to \mathbb{R}$, $f(x) = x_1$. The critical values of $f$ are $-3$, $-1$, $1$, $3$. For real $c$ let $F_c = \{x \in T : x_1 = c\}$. (i) If $|c| < 1$, then $F_c$ has exactly two connected components, and both are circles. (ii) If $1 < |c| < 3$, then $F_c$ is a circle. (iii) If $|c| = 3$, then $F_c$ is a single point, and if $|c| > 3$, then $F_c = \emptyset$.
2. (Product of the coordinates on the disk) Let $g : D \to \mathbb{R}$, $g(x) = x_1x_2$. The only critical value of $g$ is $0$, and the critical values of $g|_{\mathbb{S}^1}$ are $-\frac{1}{2}$ and $\frac{1}{2}$. For real $c$ let $G_c = \{x \in D : x_1x_2 = c\}$. (i) If $0 < |c| < \frac{1}{2}$, then $G_c$ has exactly two connected components, both are arcs, and $\operatorname{bdry} G_c = G_c \cap \mathbb{S}^1$ has four elements. (ii) If $|c| > \frac{1}{2}$, then $G_c = \emptyset$. (iii) If $|c| = \frac{1}{2}$, then $G_c$ consists of two points of $\mathbb{S}^1$. (iv) $G_0$ is the union of the two segments $\{(t, 0) : -1 \le t \le 1\}$ and $\{(0, t) : -1 \le t \le 1\}$, and it is not a $1$-dimensional manifold with boundary.
:::

## 직관

세워 둔 도넛을 한쪽에서부터 얇게 썰어 간다고 생각해 봅시다. $x_1$은 도넛의 회전축과 수직인 방향의 좌표입니다. 바깥에서 들어오면 처음에는 단면의 윤곽이 원 하나이고, 가운데 구멍에 닿는 순간 $x_1 = 1$을 지나면 둘로 갈라집니다. 구멍을 지나 $x_1 = -1$을 지나면 다시 하나가 됩니다. 원의 개수는 임계값을 지날 때 바뀝니다.

원판에서 $x_1x_2 = c$는 쌍곡선입니다. $c$가 $0$이 아니고 작으면 쌍곡선의 두 가지가 원판 안에 호를 하나씩 남기고, 호의 네 끝은 원판의 가장자리에 있습니다. $c$가 $0$이 되면 두 호가 원점에서 만나 십자 모양이 됩니다. $c$가 $\frac{1}{2}$에 가까워지면 두 호가 점점 짧아져 가장자리의 두 점이 됩니다.

## 증명

:::idea
원환면은 $\mathbb{S}^1 \frown \mathbb{S}^1$의 좌표로 옮겨 방정식을 푼다. $|c| < 1$이면 $a_1$이 $b$로 정해지고 $a_2$의 부호가 두 원을 나눈다. $1 < |c| < 3$이면 두 부호의 조각이 끝에서 만나 연결이므로 분류 정리가 원이라고 알려 준다. 원판에서는 한 좌표로 다른 좌표를 풀어 그래프로 나타낸다.
:::

:::hint
$1 < c < 3$일 때 $F_c$가 원임을 보이려고 원으로의 미분동형을 식으로 적을 필요는 없다. 콤팩트 $1$차원 다양체라는 것과 연결이라는 것이면 충분하다.
:::

:::proof
**(1)의 임계값.** $f(x) = \langle e_1, x \rangle$이므로 [[sard-theorem-examples|임계값의 예]]의 (4)의 (i)을 벡터 $e_1$에 쓴다. 그 식의 $r$와 $R$는 모두 $1$이므로 임계값은 $\varepsilon, \delta \in \{1, -1\}$에 대한 $2\varepsilon + \delta$, 곧 $-3$, $-1$, $1$, $3$이다.

**좌표.** $\Theta : \mathbb{S}^1 \frown \mathbb{S}^1 \to T$를 정칙값의 역상의 예의 (3)의 미분동형이라 하자. $a \frown b$에서의 값은 $((2 + b_1)a_1, (2 + b_1)a_2, b_2)$이다. 따라서 $F_c$는
$$
\begin{aligned}
K_c = \{a \frown b : {}&a, b \in \mathbb{S}^1, \\
&(2 + b_1)a_1 = c\}
\end{aligned}
$$
의 $\Theta$에 의한 상이고, $\Theta$는 $K_c$에서 $F_c$로의 매끄러운 미분동형을 준다. $b \in \mathbb{S}^1$이면 $1 \le 2 + b_1 \le 3$이다.

**(1)의 (i).** $|c| < 1$이면 모든 $b \in \mathbb{S}^1$에서 $|c/(2 + b_1)| < 1$이다. $\sigma \in \{1, -1\}$에 대하여 $b \in \mathbb{S}^1$에서의 값이
$$
\begin{aligned}
&\lambda_\sigma(b) = \\
&\Bigl(\tfrac{c}{2 + b_1},\ \sigma\sqrt{1 - \tfrac{c^2}{(2 + b_1)^2}}\Bigr) \frown b
\end{aligned}
$$
인 함수는 근호 안이 양수이므로 매끄럽고(부분집합 위의 매끄러운 사상의 (8)), 뒤의 두 좌표를 읽는 사상이 역함수이므로 $\mathbb{S}^1$에서 $\lambda_\sigma(\mathbb{S}^1)$로의 매끄러운 미분동형이다. $a \frown b \in K_c$이면 $a_1 = c/(2 + b_1)$이고 $a_2^2 = 1 - a_1^2 > 0$이므로 $K_c$는 서로 만나지 않는 두 집합 $\lambda_1(\mathbb{S}^1)$과 $\lambda_{-1}(\mathbb{S}^1)$의 합집합이다. $\mathbb{S}^1$은 콤팩트이고 연결이므로([[closed-one-manifold-is-a-circle|경계가 없는 콤팩트 연결 1차원 다양체]]의 (3)) 두 집합은 각각 연결이고, 콤팩트이므로 $K_c$에서 닫혀 있다. 하나가 다른 하나의 여집합이므로 둘 다 열려 있기도 하다. 두 집합을 모두 만나는 연결집합은 없으므로 둘이 $K_c$의 [[connected-component|연결 성분]] 전체이다. $\Theta$로 옮기면 $F_c$의 연결 성분도 두 개이고 둘 다 원이다.

**(1)의 (ii).** $x \in T$인 것과 $(-x_1, x_2, x_3) \in T$인 것은 같으므로, 첫째 좌표의 부호를 바꾸는 미분동형이 $F_c$를 $F_{-c}$로 옮긴다. 따라서 $1 < c < 3$이라 해도 된다. $c$는 $f$의 정칙값이므로 [[preimage-of-a-regular-value|정칙값의 역상]]의 정리에 의해 $F_c$는 $1$차원 다양체이고, 콤팩트 집합 $T$에서 닫혀 있으므로 콤팩트이다. $a \frown b \in K_c$이면 $a_1 \le 1$이므로 $2 + b_1 \ge c$, 곧 $b_1 \ge c - 2$이고 $-1 < c - 2 < 1$이다. $A = \{b \in \mathbb{S}^1 : b_1 \ge c - 2\}$는 $s$에서의 값이 $(s, \sqrt{1 - s^2})$인 함수와 $(s, -\sqrt{1 - s^2})$인 함수에 의한 구간 $[c - 2, 1]$의 두 상의 합집합이다. 두 상은 연결이고([[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2), [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)) 점 $(1, 0)$을 공유하므로 $A$는 연결이다([[union-of-connected-sets|연결집합의 합집합]]의 (2)). (i)의 식 $\lambda_\sigma(b)$는 $b \in A$에서도 정해지고(근호 안은 $0$ 이상이다) $A$에서 연속이며, $K_c = \lambda_1(A) \cup \lambda_{-1}(A)$이다. 두 집합은 연결이고, $b_1 = c - 2$인 $b \in A$에서 $\lambda_1(b) = \lambda_{-1}(b) = (1, 0) \frown b$이므로 만난다. 따라서 $K_c$와 $F_c$는 연결이고 공집합이 아니다. 경계가 없는 콤팩트 연결 1차원 다양체의 (2)에 의해 $F_c$는 원이다.

**(1)의 (iii).** $|(2 + b_1)a_1| \le 3$이므로 $|c| > 3$이면 $K_c = \emptyset$이다. $c = 3$이면 $2 + b_1 = 3$이고 $a_1 = 1$이어야 하므로 $K_3 = \{(1, 0) \frown (1, 0)\}$이고 $F_3 = \{(3, 0, 0)\}$이다. $c = -3$이면 같은 식으로 $F_{-3} = \{(-3, 0, 0)\}$이다.

**(2)의 임계값.** $x \in D$이면 $T_xD = \mathbb{R}^2$이고([[manifold-with-boundary|경계가 있는 다양체]]의 (4)) $d_xg(v) = x_2v_1 + x_1v_2$이므로, 이것이 영사상인 것은 정확히 $x = (0, 0)$일 때이다. 따라서 $g$의 임계값은 $0$ 하나이다. $x \in \mathbb{S}^1$이면 $T_x\mathbb{S}^1$은 $(-x_2, x_1)$이 생성하고([[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)) 이 벡터에서 $d_xg$의 값은 $x_1^2 - x_2^2$이다. 이것이 $0$인 것은 정확히 $x_1^2 = x_2^2 = \frac{1}{2}$일 때이고, 그때 $g(x)$는 $\frac{1}{2}$이거나 $-\frac{1}{2}$이며 두 값이 모두 나온다.

**(2)의 (ii), (iii).** $x \in D$이면 $(|x_1| - |x_2|)^2 \ge 0$이므로
$$
|x_1x_2| \le \tfrac{1}{2}(x_1^2 + x_2^2) \le \tfrac{1}{2}
$$
이다. 따라서 (ii)가 성립한다. $|x_1x_2| = \frac{1}{2}$이면 $|x_1| = |x_2|$이고 $x_1^2 + x_2^2 = 1$이므로 $|x_1| = |x_2| = 1/\sqrt{2}$이다. $c = \frac{1}{2}$이면 두 좌표의 부호가 같은 두 점, $c = -\frac{1}{2}$이면 부호가 다른 두 점이다.

**(2)의 (i).** $0 < |c| < \frac{1}{2}$이라 하자. $x \in G_c$이면 $x_1 \ne 0$이고 $x_2 = c/x_1$이다. $s = x_1^2$으로 쓰면 $\lVert x \rVert \le 1$인 것은 정확히 $s + c^2/s \le 1$, 곧 $s^2 - s + c^2 \le 0$일 때이고, 이것은 정확히 $\alpha \le s \le \beta$일 때이다. 여기서
$$
\begin{aligned}
\alpha &= \tfrac{1}{2}\bigl(1 - \sqrt{1 - 4c^2}\bigr), \\
\beta &= \tfrac{1}{2}\bigl(1 + \sqrt{1 - 4c^2}\bigr)
\end{aligned}
$$
이고 $0 < \alpha < \beta < 1$이다. $\sigma \in \{1, -1\}$에 대하여 $s \in [\sqrt{\alpha}, \sqrt{\beta}]$에서의 값이 $\sigma(s, c/s)$인 함수는 매끄럽고, 첫째 좌표에 $\sigma$를 곱해 읽는 사상이 역함수이므로 상 $E_\sigma$로의 매끄러운 미분동형이다. $[0, 1]$을 $[\sqrt{\alpha}, \sqrt{\beta}]$로 옮기는 일차함수와 합성하면 $E_\sigma$는 호이다. $G_c$는 첫째 좌표의 부호가 다른 $E_1$과 $E_{-1}$의 합집합이고, (1)의 (i)에서와 같이 둘은 연결이고 콤팩트이며 서로 만나지 않으므로 $G_c$의 연결 성분 전체이다. $c$는 $g$와 $g|_{\mathbb{S}^1}$의 정칙값이므로 경계가 있을 때 정칙값의 역상의 (2)에 의해 $G_c$는 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} G_c = G_c \cap \mathbb{S}^1$이다. 경계점은 호마다 둘이므로([[boundary-points-of-a-one-manifold|1차원 다양체의 경계점은 짝수 개]]의 (1)) 모두 네 개이다.

**(2)의 (iv).** $x_1x_2 = 0$인 것은 정확히 $x_1 = 0$이거나 $x_2 = 0$일 때이므로 $G_0$은 두 선분의 합집합이다. $G_0$이 경계가 있는 $1$차원 다양체라면, $t$에서의 값이 $(t, 0)$인 곡선과 $(0, t)$인 곡선($0 \le t < 1$)이 모두 $(0, 0)$에서 출발하는 $G_0$ 안의 매끄러운 곡선이므로 출발 속도 $e_1$과 $e_2$가 $1$차원 부분공간 $T_{(0,0)}G_0$에 든다. 두 벡터는 일차독립이므로 모순이다.
:::

## 예시와 반례

:::example[정가운데를 자른 단면]
$c = 0$이면 $F_0 = \{x \in T : x_1 = 0\}$은 $\{(0, x_2, x_3) : (|x_2| - 2)^2 + x_3^2 = 1\}$입니다. 중심이 $(0, 2, 0)$과 $(0, -2, 0)$이고 반지름이 $1$인 두 원입니다. (1)의 (i)의 두 연결 성분을 식으로 바로 볼 수 있는 경우입니다.
:::

:::example[c = 2 인 단면]
(1)의 (ii)에 의해 $F_2 = \{x \in T : x_1 = 2\}$는 $\mathbb{S}^1$과 미분동형입니다. $(2, 0, 1)$, $(2, 0, -1)$, $(2, \sqrt{5}, 0)$, $(2, -\sqrt{5}, 0)$이 이 집합의 점입니다. "원"은 미분동형인 집합을 뜻하고 거리까지 원이라는 말은 아닙니다. $(2, 0, 0)$에서 앞의 두 점까지의 거리는 $1$이고 뒤의 두 점까지의 거리는 $\sqrt{5}$입니다.
:::

:::counterexample[경계로 제한한 사상의 정칙값도 확인해야 한다]
$\frac{1}{2}$은 $g : D \to \mathbb{R}$의 정칙값이지만 $g|_{\mathbb{S}^1}$의 임계값입니다. $G_{1/2}$은 두 점으로 이루어진 집합이어서 $0$차원 다양체이고, 두 차원의 차인 $1$차원 다양체가 아닙니다. 경계가 있을 때 정칙값의 역상의 정리에서 $g|_{\mathbb{S}^1}$에 대한 가정을 뺄 수 없다는 것을 보여 줍니다.
:::

## 확인 질문

:::check[$c$가 $0$이 아닌 채로 $0$에 가까워지면 $G_c$의 경계점 네 개는 어디에 가까워지는가?]
$\alpha$는 $0$에, $\beta$는 $1$에 가까워지므로 $(\pm 1, 0)$과 $(0, \pm 1)$에 가까워집니다. 십자 모양 $G_0$이 원과 만나는 네 점입니다.
:::

:::check[$\frac{1}{2} < |c|$인 $c$는 $g$의 정칙값인가?]
그렇습니다. $g(x) = c$인 점 $x \in D$가 없으므로 그런 점이 모두 정칙점이라는 조건이 저절로 성립합니다. $g|_{\mathbb{S}^1}$에 대해서도 같습니다.
:::
