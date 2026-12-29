---
title: 직사각형을 가로지르는 두 연속 경로는 만난다
title_en: Crossing Paths in a Rectangle
aliases: [직사각형의 교차 보조정리, 파쇼다 만남 정리, 가로지르는 두 연속 경로, crossing lemma for paths in a rectangle, Fashoda meet theorem]
kind: theorem
field: algebraic-topology
msc: ["54D05", "55M20", "57N05"]
level: undergrad
summary: 닫힌 직사각형 안에서 왼쪽 변에서 오른쪽 변으로 가는 연속 경로와 아랫변에서 윗변으로 가는 연속 경로는 반드시 만난다. 만나지 않는다고 하면 두 시각의 순서쌍을 정사각형의 둘레로 보내는 연속함수가 생기고, 브라우어 고정점 정리와 어긋난다.
requires: [continuous-path, plane-and-complex-plane, convex-set, heine-borel-in-rn, brouwer-for-compact-convex-sets]
proof: full
sources:
  - ref: isabelle-hol-plane-topology
    loc: "fashoda_unit, Fashoda_Theorem.thy:76–85; fashoda_unit_path, Fashoda_Theorem.thy:222–232; fashoda, Fashoda_Theorem.thy:267–277"
    checked: original
    note: "출처 fashoda 는 ℝ² 의 상자 cbox a b 에 상이 포함되는 두 경로 f, g 가운데 f 는 첫째 좌표가 a 의 것에서 b 의 것으로, g 는 둘째 좌표가 a 의 것에서 b 의 것으로 가면 두 상이 만난다고 진술한다. fashoda_unit 은 [−1, 1]² 에서의 같은 진술이다. 이 항목의 (1), (2)와 같다. 출처의 fashoda_unit 의 증명은 f(x₁) − g(x₂) 를 최대 노름으로 나누고 첫째 좌표의 부호를 바꾼 함수에 브라우어 고정점 정리를 쓴다. 이 항목의 증명은 같은 길이다. 출처의 파일 이름과 절 제목이 'Fashoda Meet Theorem' 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$a < b$, $c < d$인 실수 $a$, $b$, $c$, $d$에 대하여 닫힌 직사각형
$$
\begin{aligned}
R = \{z \in \mathbb{C} : {}&a \le \operatorname{Re} z \le b, \\
&c \le \operatorname{Im} z \le d\}
\end{aligned}
$$
를 생각한다.

1. (가로지르는 두 연속 경로) $h$와 $v$가 상이 $R$에 포함되는 $\mathbb{C}$의 [[continuous-path|연속 경로]]이고
   $$
   \begin{aligned}
   \operatorname{Re} h(0) &= a, & \operatorname{Re} h(1) &= b, \\
   \operatorname{Im} v(0) &= c, & \operatorname{Im} v(1) &= d
   \end{aligned}
   $$
   라 하자. 그러면 $h(s) = v(t)$인 $s, t \in [0, 1]$이 있다.
2. ($\mathbb{R}^2$에서) $h$와 $v$가 상이 $\{x \in \mathbb{R}^2 : a \le x_1 \le b,\ c \le x_2 \le d\}$에 포함되는 $\mathbb{R}^2$의 연속 경로이고 $h(0)_1 = a$, $h(1)_1 = b$, $v(0)_2 = c$, $v(1)_2 = d$이면, $h(s) = v(t)$인 $s, t \in [0, 1]$이 있다.
:::

:::english
For reals $a < b$ and $c < d$, consider the closed rectangle
$$
\begin{aligned}
R = \{z \in \mathbb{C} : {}&a \le \operatorname{Re} z \le b, \\
&c \le \operatorname{Im} z \le d\}.
\end{aligned}
$$

1. (Two crossing paths) Let $h$ and $v$ be paths in $\mathbb{C}$ whose images are contained in $R$, with
   $$
   \begin{aligned}
   \operatorname{Re} h(0) &= a, & \operatorname{Re} h(1) &= b, \\
   \operatorname{Im} v(0) &= c, & \operatorname{Im} v(1) &= d.
   \end{aligned}
   $$
   Then there are $s, t \in [0, 1]$ with $h(s) = v(t)$.
2. (In $\mathbb{R}^2$) Let $h$ and $v$ be paths in $\mathbb{R}^2$ whose images are contained in $\{x \in \mathbb{R}^2 : a \le x_1 \le b,\ c \le x_2 \le d\}$, with $h(0)_1 = a$, $h(1)_1 = b$, $v(0)_2 = c$ and $v(1)_2 = d$. Then there are $s, t \in [0, 1]$ with $h(s) = v(t)$.
:::

## 직관

네모난 운동장의 서쪽 담에서 동쪽 담까지 끈을 하나 늘어놓고, 남쪽 담에서 북쪽 담까지 다른 끈을 늘어놓습니다. 두 끈이 운동장을 벗어나지 않으면 어디선가 겹칩니다. 끈이 아무리 구불구불해도, 자기 자신과 겹쳐도 그렇습니다.

운동장을 벗어나도 된다면 한 끈이 다른 끈의 끝을 돌아서 갈 수 있으므로 만나지 않을 수 있습니다. 끝점이 어느 담에 있는지와 담을 넘지 않는다는 것이 함께 쓰입니다.

두 끈 위를 걷는 두 사람의 위치 $h(s)$, $v(t)$를 생각하면, 만나지 않는다는 것은 둘을 잇는 화살표가 $0$이 되지 않는다는 것입니다. 증명은 이 화살표의 방향을 정사각형의 둘레 위의 점으로 바꾸고, 그것을 다시 시각의 순서쌍으로 읽습니다.

## 증명

:::idea
좌표를 바꾸어 직사각형을 $[-1, 1]$의 두 좌표로 재고, 두 연속 경로가 만나지 않는다고 합니다. 그러면 위치의 차를 두 좌표의 절댓값 가운데 큰 것으로 나눌 수 있고, 이것으로 $[0, 1]^2$에서 그 둘레로 가는 연속함수를 만듭니다. 부호를 알맞게 정하면 고정점이 네 변의 어디에도 있을 수 없습니다.
:::

:::hint
고정점 $(s, t)$에서 $s = 1$이라 하면 $h(1)$은 오른쪽 변에 있습니다. 이때 $v(t)$의 가로 좌표가 $h(1)$의 것보다 클 수 있습니까?
:::

:::proof
**(2)는 (1)에서 나온다.** [[plane-and-complex-plane|ℝ² 를 ℂ 로 옮기는 사상]] $\varpi$는 연속인 전단사이고 $\operatorname{Re} \varpi(x) = x_1$, $\operatorname{Im} \varpi(x) = x_2$이므로(그 항목의 (1), (3)), $\varpi \circ h$와 $\varpi \circ v$에 (1)을 쓴다.

**(1).** $s, t \in [0, 1]$에서
$$
\begin{aligned}
x_h(s) &= \frac{2\operatorname{Re} h(s) - a - b}{b - a}, \\
y_h(s) &= \frac{2\operatorname{Im} h(s) - c - d}{d - c}, \\
x_v(t) &= \frac{2\operatorname{Re} v(t) - a - b}{b - a}, \\
y_v(t) &= \frac{2\operatorname{Im} v(t) - c - d}{d - c}
\end{aligned}
$$
로 둔다. 네 함수는 연속이고, $h$와 $v$의 상이 $R$에 포함되므로 값이 모두 $[-1, 1]$에 든다. 가정에 의해
$$
\begin{aligned}
x_h(0) &= -1, & x_h(1) &= 1, \\
y_v(0) &= -1, & y_v(1) &= 1
\end{aligned}
$$
이다. $h(s) = v(t)$인 것은 정확히 $x_h(s) = x_v(t)$이고 $y_h(s) = y_v(t)$일 때이다.

$h(s) = v(t)$인 $s$, $t$가 없다고 하자. $X(s, t) = x_v(t) - x_h(s)$, $Y(s, t) = y_h(s) - y_v(t)$로 두면 둘은 연속이고 한꺼번에 $0$이 되지 않는다. $|X(s, t)|$와 $|Y(s, t)|$ 가운데 작지 않은 것을 $N(s, t)$라 하면
$$
N = \tfrac{1}{2}\bigl(|X| + |Y| + \bigl||X| - |Y|\bigr|\bigr)
$$
이므로 $N$은 연속이고 언제나 $N(s, t) > 0$이다. $K = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$은 공집합이 아니고 [[convex-set|볼록]]이며, 닫힌집합이고 유계이므로 [[heine-borel-in-rn|콤팩트]]이다. $x \in K$에 대하여 $s = x_1$, $t = x_2$로 두고
$$
\begin{aligned}
F(x)_1 &= \frac{1}{2} + \frac{X(s, t)}{2N(s, t)}, \\
F(x)_2 &= \frac{1}{2} + \frac{Y(s, t)}{2N(s, t)}
\end{aligned}
$$
로 $F(x) \in \mathbb{R}^2$를 정한다. $|X| \le N$, $|Y| \le N$이므로 $F(x) \in K$이고, $F : K \to K$는 연속이다. [[brouwer-for-compact-convex-sets|콤팩트 볼록집합의 브라우어 고정점 정리]]의 (1)에 의해 $F(x) = x$인 $x \in K$가 있다. 그 $s$, $t$에서
$$
\begin{aligned}
X(s, t) &= (2s - 1)N(s, t), \\
Y(s, t) &= (2t - 1)N(s, t)
\end{aligned}
$$
이다. $|X(s, t)| = N(s, t)$이거나 $|Y(s, t)| = N(s, t)$이므로 $s \in \{0, 1\}$이거나 $t \in \{0, 1\}$이다.

- $s = 1$이면 $x_v(t) - 1 = X(1, t) = N(1, t) > 0$이므로 $x_v(t) > 1$이다.
- $s = 0$이면 $x_v(t) + 1 = X(0, t) = -N(0, t) < 0$이므로 $x_v(t) < -1$이다.
- $t = 1$이면 $y_h(s) - 1 = Y(s, 1) = N(s, 1) > 0$이므로 $y_h(s) > 1$이다.
- $t = 0$이면 $y_h(s) + 1 = Y(s, 0) = -N(s, 0) < 0$이므로 $y_h(s) < -1$이다.

네 경우 모두 값이 $[-1, 1]$에 든다는 것과 어긋난다. 따라서 $h(s) = v(t)$인 $s$, $t$가 있다.
:::

## 예시와 반례

:::example[대각선을 따라가는 연속 경로]
$R$가 $0 \le \operatorname{Re} z \le 1$, $0 \le \operatorname{Im} z \le 1$인 정사각형이고 $v(t) = t + ti$라 합시다. $v$는 왼쪽 아래 꼭짓점에서 오른쪽 위 꼭짓점으로 가므로 (1)의 가정을 만족합니다. 따라서 왼쪽 변의 아무 점에서 오른쪽 변의 아무 점으로 $R$ 안에서 가는 연속 경로는 실수부와 허수부가 같은 점을 지납니다.
:::

:::counterexample[직사각형을 벗어나는 연속 경로]
$R$가 $-1 \le \operatorname{Re} z \le 1$, $-1 \le \operatorname{Im} z \le 1$인 정사각형이라 합시다. $h$는 $-1$에서 $1$로 가는 선분을 따르고, $v$는 $-i$에서 $2 - i$, $2 + i$를 차례로 거쳐 $i$로 가는 세 선분을 따른다고 합시다. $v$는 실수축을 $2$에서만 만나므로 두 상은 만나지 않습니다. $v$의 상이 $R$에 포함되지 않아 (1)을 쓸 수 없습니다.
:::

## 확인 질문

:::check[(1)에서 $h$와 $v$의 끝점이 직사각형의 꼭짓점이어도 되는가?]
됩니다. 가정은 $h(0)$의 실수부가 $a$라는 것뿐이고 허수부는 $c$와 $d$ 사이의 아무 값이어도 됩니다. 예컨대 $h(0) = v(0)$이 왼쪽 아래 꼭짓점이면 결론은 $s = t = 0$으로 바로 성립합니다.
:::

:::check[증명에서 $h$와 $v$가 단사라는 것이 쓰였는가?]
쓰이지 않았고, 가정에도 없습니다. 두 연속 경로는 자기 자신과 만나도 되고 어느 동안 멈춰 있어도 됩니다.
:::
