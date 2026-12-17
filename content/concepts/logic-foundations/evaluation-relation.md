---
title: 계산 관계
title_en: The Evaluation Relation
aliases: [계산 관계, 표기의 계산, evaluation relation, evaluation of notations]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 표기 e 를 부호가 x 인 입력에서 계산하면 y 가 나온다는 것을 3자리 관계 Ev 로 정의한다. 기본 함수의 값을 출발점으로 두고, 합성·원시 재귀·최소화의 계산 규칙에 대해 닫힌 가장 작은 관계로 정한다. Ev 에서 앞의 두 성분이 같으면 셋째 성분도 같고, k자리 표기 e 와 길이 k 인 입력에 대해, 표기 e 와 입력의 부호와 y 의 셋이 Ev 에 드는 것은 정확히 e 가 나타내는 부분함수가 그 입력에서 정의되고 값이 y 일 때이다.
requires: [notation-for-partial-recursive-functions, code-of-finite-sequence, closure-under-operations, partial-functions-of-several-variables, unbounded-minimization, primitive-recursive-function, primitive-recursive-relation, string-of-symbols]
sources:
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/PartrecCode.lean, Nat.Partrec.Code.eval(444–473)"
    checked: original
    note: "mathlib 은 코드의 뜻을 코드에 대한 재귀로 정의한 부분함수 eval : Code → ℕ →. ℕ 로 준다(458–473행). 원시 재귀 코드 prec 는 입력 pair a n 의 n 이 0 이면 eval cf a, n = k + 1 이면 eval cg (pair a (pair k (eval (prec cf cg) (pair a k)))) 를 돌려주어 재귀 변수가 마지막 자리에 있고, 최소화 코드 rfind′ 는 eval cf (pair a n) = 0 인 가장 작은 n ≥ m 을, 그런 n 이 있고 m ≤ k ≤ n 인 모든 k 에서 eval cf (pair a k) 가 끝날 때 돌려준다(설명 444–457행). 이 항목은 같은 계산을 규칙의 닫힘으로 정의한 관계로 적는다. 최소화 계산 규칙이 0 부터 z 까지의 값이 모두 정의되기를 요구하는 것은 rfind′ 의 그 조건을 m = 0 으로 둔 것과 같은 뜻이다."
  - ref: carneiro-formalizing-computability
    loc: "5.1 Codes for functions, 11쪽"
    checked: original
    note: "출처는 코드의 뜻을 '평가' 함수 eval : code → ℕ →. ℕ 로 정의해 보이고(11쪽), find′ f (a, m) = (μn. f(a, n + m) = 0) + m 이 find 와 같은 함수족을 준다고 적는다. 출처는 'f 가 부분 재귀 함수인 것은 정확히 f = eval f̂ 인 코드 f̂ 가 있을 때'라는 동치를 평가의 정의에서 바로 따르는 것으로 적는다(11쪽). 이 항목의 (3)은 그 동치에 쓰이는 평가와 표기의 뜻이 일치한다는 것을, 이 사이트의 여러 변수 표기에 대해 진술한 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 줄 범위와 표준형 증명 스케치의 위치, 0자리 Zero 의 표기를 확인"
updated: 2026-12-17
---

:::statement
표기, $k$자리 표기, $e$가 나타내는 부분함수 $\operatorname{den}(e)$는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이다. $\operatorname{code}$, 길이 $\operatorname{lh}$, 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, 규칙과 닫힘 $\operatorname{Clo}_R(B)$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. $W_k$, $k$자리 부분함수, 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이고, 영점 후보와 $\operatorname{Mn}$은 [[unbounded-minimization|최소화]]의 것이며, $k$자리 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 아래에서 $k, m, n, a, v, y, z \ge 0$은 수이고, $\vec{x} = \langle x_1, \dots, x_k \rangle \in W_k$일 때 $\operatorname{code}(\vec{x}, a)$와 $\operatorname{code}(\vec{x}, a, v)$는 $\operatorname{code}(\vec{x} \frown \langle a \rangle)$와 $\operatorname{code}(\vec{x} \frown \langle a, v \rangle)$이다. $\operatorname{code}(\varepsilon) = 0$이다.

**계산 관계.** $W_3$의 부분집합 $B_{\mathrm{E}}$를 다음 원소 전체로 정한다.
- $\langle \operatorname{code}(0, 0), 0, 0 \rangle$.
- 모든 $a$에서 $\langle \operatorname{code}(1, 1), \operatorname{code}(a), a + 1 \rangle$.
- $1 \le i \le k$이고 $\vec{x} \in W_k$일 때 $\langle \operatorname{code}(2, k, i), \operatorname{code}(\vec{x}), x_i \rangle$.

$W_3$ 위의 규칙의 집합 $R_{\mathrm{E}}$를 다음 세 종류의 규칙 전체로 정한다.
- (합성 계산 규칙) $e = \operatorname{code}(3, n, f, \operatorname{code}(\langle g_1, \dots, g_m \rangle))$가 표기이고 $\vec{x} \in W_n$일 때, 모든 $v_1, \dots, v_m$, $y$에서 규칙 $(s, \langle e, \operatorname{code}(\vec{x}), y \rangle)$. 여기서 $s$는 다음 $m + 1$개의 원소를 이 순서로 늘어놓은 기호열이다.
  $$
  \begin{gathered}
  \langle g_j, \operatorname{code}(\vec{x}), v_j \rangle \quad (1 \le j \le m), \\
  \langle f, \operatorname{code}(\langle v_1, \dots, v_m \rangle), y \rangle
  \end{gathered}
  $$
- (재귀 계산 규칙) $e = \operatorname{code}(4, k + 1, f, g)$가 표기이고 $\vec{x} \in W_k$일 때, 모든 $a$, $v$, $y$에서 다음 두 규칙.
  $$
  \begin{aligned}
  &(\langle \langle f, \operatorname{code}(\vec{x}), y \rangle \rangle, \\
  &\quad \langle e, \operatorname{code}(\vec{x}, 0), y \rangle), \\
  &(\langle \langle e, \operatorname{code}(\vec{x}, a), v \rangle, \\
  &\quad\ \langle g, \operatorname{code}(\vec{x}, a, v), y \rangle \rangle, \\
  &\quad \langle e, \operatorname{code}(\vec{x}, a + 1), y \rangle)
  \end{aligned}
  $$
- (최소화 계산 규칙) $e = \operatorname{code}(5, k, g)$가 표기이고 $\vec{x} \in W_k$일 때, $i < z$이면 $v_i \ne 0$이고 $v_z = 0$인 모든 $z$와 $v_0, \dots, v_z$에서 규칙 $(s, \langle e, \operatorname{code}(\vec{x}), z \rangle)$. 여기서 $s$는 $\langle g, \operatorname{code}(\vec{x}, i), v_i \rangle$($i = 0, 1, \dots, z$)를 이 순서로 늘어놓은 기호열이다.

$3$자리 관계 $\operatorname{Ev} = \operatorname{Clo}_{R_{\mathrm{E}}}(B_{\mathrm{E}})$를 **계산 관계**(evaluation relation)라 한다. $\langle e, x, y \rangle \in \operatorname{Ev}$는 "표기 $e$를 부호가 $x$인 입력에서 계산하면 $y$가 나온다"로 읽는다.

다음이 성립한다.

1. (모양) $\langle e, x, y \rangle \in \operatorname{Ev}$이면 $e$는 표기이고, $x = \operatorname{code}(\vec{x})$인 $\vec{x} \in W_{(e)_2}$가 있다.
2. (값은 하나뿐) $\langle e, x, y \rangle \in \operatorname{Ev}$이고 $\langle e, x, y' \rangle \in \operatorname{Ev}$이면 $y = y'$이다.
3. (표기가 나타내는 부분함수) $e$가 $k$자리 표기이고 $\vec{x} \in W_k$이면, $\langle e, \operatorname{code}(\vec{x}), y \rangle \in \operatorname{Ev}$인 것은 정확히 $\operatorname{den}(e)$가 $\vec{x}$에서 정의되고 $\operatorname{den}(e)(\vec{x}) = y$일 때이다. 곧
   $$
   \begin{aligned}
   \operatorname{den}(e) = \{&(\vec{x}, y) : \vec{x} \in W_k, \\
   &\langle e, \operatorname{code}(\vec{x}), y \rangle \in \operatorname{Ev}\}
   \end{aligned}
   $$
   이다.
:::

:::english
Notations, $k$-place notations and $\operatorname{den}(e)$ are as in "notations for partial recursive functions"; $\operatorname{code}$, $\operatorname{lh}$ and $(m)_i$ as in "codes of finite sequences"; rules and $\operatorname{Clo}_R(B)$ as in "closure under rules"; $W_k$ and $k$-place partial functions as in "composition and primitive recursion of partial functions"; zero candidates and $\operatorname{Mn}$ as in "unbounded minimization". For $\vec{x} \in W_k$ write $\operatorname{code}(\vec{x}, a)$ and $\operatorname{code}(\vec{x}, a, v)$ for the codes of $\vec{x} \frown \langle a \rangle$ and $\vec{x} \frown \langle a, v \rangle$.

**The evaluation relation.** Let $B_{\mathrm{E}} \subseteq W_3$ consist of $\langle \operatorname{code}(0, 0), 0, 0 \rangle$, all $\langle \operatorname{code}(1, 1), \operatorname{code}(a), a + 1 \rangle$, and all $\langle \operatorname{code}(2, k, i), \operatorname{code}(\vec{x}), x_i \rangle$ with $1 \le i \le k$ and $\vec{x} \in W_k$. Let $R_{\mathrm{E}}$ consist of: for a notation $e = \operatorname{code}(3, n, f, \operatorname{code}(\langle g_1, \dots, g_m \rangle))$ and $\vec{x} \in W_n$, the rules with premises $\langle g_j, \operatorname{code}(\vec{x}), v_j \rangle$ ($1 \le j \le m$) and $\langle f, \operatorname{code}(\langle v_1, \dots, v_m \rangle), y \rangle$ and conclusion $\langle e, \operatorname{code}(\vec{x}), y \rangle$; for a notation $e = \operatorname{code}(4, k + 1, f, g)$ and $\vec{x} \in W_k$, the rules from $\langle f, \operatorname{code}(\vec{x}), y \rangle$ to $\langle e, \operatorname{code}(\vec{x}, 0), y \rangle$ and from $\langle e, \operatorname{code}(\vec{x}, a), v \rangle$ and $\langle g, \operatorname{code}(\vec{x}, a, v), y \rangle$ to $\langle e, \operatorname{code}(\vec{x}, a + 1), y \rangle$; for a notation $e = \operatorname{code}(5, k, g)$ and $\vec{x} \in W_k$, the rules from $\langle g, \operatorname{code}(\vec{x}, i), v_i \rangle$ ($0 \le i \le z$), where $v_i \ne 0$ for $i < z$ and $v_z = 0$, to $\langle e, \operatorname{code}(\vec{x}), z \rangle$. The $3$-place relation $\operatorname{Ev} = \operatorname{Clo}_{R_{\mathrm{E}}}(B_{\mathrm{E}})$ is the **evaluation relation**.

The following hold.

1. If $\langle e, x, y \rangle \in \operatorname{Ev}$, then $e$ is a notation and $x = \operatorname{code}(\vec{x})$ for some $\vec{x} \in W_{(e)_2}$.
2. If $\langle e, x, y \rangle$ and $\langle e, x, y' \rangle$ are in $\operatorname{Ev}$, then $y = y'$.
3. If $e$ is a $k$-place notation and $\vec{x} \in W_k$, then $\langle e, \operatorname{code}(\vec{x}), y \rangle \in \operatorname{Ev}$ iff $\operatorname{den}(e)$ is defined at $\vec{x}$ with value $y$.
:::

## 직관

[[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 $\operatorname{den}(e)$는 표기가 나타내는 부분함수를 한꺼번에 정합니다. 계산 관계는 같은 것을 "입력 하나에서 값 하나"씩 정합니다. 규칙 하나는 계산의 한 걸음입니다. 예를 들어 합성 계산 규칙은 "안쪽 표기 $g_1, \dots, g_m$을 입력 $\vec{x}$에서 계산해 $v_1, \dots, v_m$을 얻고, 바깥 표기 $f$를 입력 $\langle v_1, \dots, v_m \rangle$에서 계산해 $y$를 얻었으면, $e$를 $\vec{x}$에서 계산한 값은 $y$이다"라는 뜻입니다.

입력과 출력을 모두 수 하나로 적은 까닭은, 이렇게 하면 $\operatorname{Ev}$의 원소가 $W_3$의 원소, 곧 수 셋이 되고, 계산의 걸음들을 늘어놓은 기록도 수의 열이 되기 때문입니다. 그 기록이 바른지는 뒤에서 원시 재귀 관계로 판정할 수 있습니다.

최소화 계산 규칙은 $z$에서 $0$이 나오기 전의 모든 $i < z$에서 $g$의 값이 정의되고 $0$이 아니기를 요구합니다. 이것은 [[unbounded-minimization|최소화]]의 영점 후보의 조건을 그대로 옮긴 것입니다. 그래서 어떤 $i$에서 $g$의 계산이 끝나지 않고 $i$보다 앞에서 $0$이 나오지 않았으면, $i$ 뒤에 $0$이 나와도 최소화의 계산은 끝나지 않습니다.

## 성질의 증명

:::proof
"닫힘의 (n)"은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (n)이다. [[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 $\operatorname{code}$는 단사이므로, 두 부호가 같으면 그 기호열이 같고 따라서 길이와 성분이 모두 같다. 특히 $\operatorname{code}(3, n, f, w) = \operatorname{code}(3, n', f', w')$이면 $n = n'$, $f = f'$, $w = w'$이다.

**(1)** $B_{\mathrm{E}}$의 원소와 $R_{\mathrm{E}}$의 규칙의 결론은 모두 말한 모양이다. $\operatorname{code}(0, 0)$, $\operatorname{code}(1, 1)$, $\operatorname{code}(2, k, i)$는 차례로 $0$, $1$, $k$자리 표기이고, $\operatorname{code}(a)$는 $\langle a \rangle \in W_1$의 부호이다. 합성 계산 규칙의 결론 $\langle e, \operatorname{code}(\vec{x}), y \rangle$에서 $e$는 표기이고 $\vec{x} \in W_n$, $(e)_2 = n$이다. 재귀 계산 규칙의 결론의 둘째 성분은 $W_{k+1}$의 원소 $\vec{x} \frown \langle a \rangle$의 부호이고 $(e)_2 = k + 1$이다. 최소화 계산 규칙도 같다. 닫힘의 (5)에 의해 $\operatorname{Ev}$의 원소는 $B_{\mathrm{E}}$의 원소이거나 규칙의 결론이다.

**(2)** $Q$를 "$\langle e, x, y' \rangle \in \operatorname{Ev}$이면 $y' = y$"인 $\langle e, x, y \rangle \in \operatorname{Ev}$ 전체로 두고 닫힘의 (4)를 쓴다. $t = \langle e, x, y \rangle$가 $B_{\mathrm{E}}$의 원소이거나 전제가 모두 $\operatorname{Ev} \cap Q$에 드는 규칙의 결론일 때 $t \in Q$임을 보이면 된다. $t' = \langle e, x, y' \rangle \in \operatorname{Ev}$라 하자. 닫힘의 (5)에 의해 $t'$도 $B_{\mathrm{E}}$의 원소이거나 전제가 모두 $\operatorname{Ev}$에 드는 규칙의 결론이다. (1)에 의해 $e$는 표기이고, $(e)_1$이 $0$, $1$, $2$이면 $t$와 $t'$은 $B_{\mathrm{E}}$의 원소이며 $(e)_1$이 $3$, $4$, $5$이면 각각 합성, 재귀, 최소화 계산 규칙의 결론이다. 또 위의 단사성에 의해 $t$와 $t'$의 규칙에 쓰인 표기의 성분($f$, $g$, $g_j$ 등)은 같고, $x = \operatorname{code}(\vec{x})$인 $\vec{x}$도 하나뿐이다.
- $B_{\mathrm{E}}$: $e = \operatorname{code}(0, 0)$이면 $y = y' = 0$이다. $e = \operatorname{code}(1, 1)$이면 $x = \operatorname{code}(a)$인 $a$가 하나뿐이므로 $y = y' = a + 1$이다. $e = \operatorname{code}(2, k, i)$이면 $y = y' = x_i$이다.
- 합성: $t$의 전제를 $\langle g_j, x, v_j \rangle$, $\langle f, \operatorname{code}(\langle v_1, \dots, v_m \rangle), y \rangle$, $t'$의 전제를 $\langle g_j, x, v'_j \rangle$, $\langle f, \operatorname{code}(\langle v'_1, \dots, v'_m \rangle), y' \rangle$이라 하자. $\langle g_j, x, v_j \rangle \in Q$이므로 $v'_j = v_j$이다. 그러면 $t'$의 마지막 전제는 $\langle f, \operatorname{code}(\langle v_1, \dots, v_m \rangle), y' \rangle$이고, $t$의 마지막 전제가 $Q$에 드므로 $y' = y$이다.
- 재귀: $e = \operatorname{code}(4, k + 1, f, g)$라 하자. (1)에 의해 $x$는 길이 $k + 1$인 기호열의 부호이므로 $x = \operatorname{code}(\vec{x}, b)$인 $\vec{x} \in W_k$와 $b$가 하나씩 있다. 두 재귀 계산 규칙 가운데 첫째의 결론은 마지막 성분이 $0$인 기호열의 부호를, 둘째의 결론은 마지막 성분이 $a + 1 \ge 1$인 기호열의 부호를 둘째 성분으로 가지므로, $t$와 $t'$은 같은 규칙의 결론이다. $b = 0$이면 전제는 $\langle f, \operatorname{code}(\vec{x}), y \rangle$와 $\langle f, \operatorname{code}(\vec{x}), y' \rangle$이고 앞의 것이 $Q$에 드므로 $y' = y$이다. $b = a + 1$이면 $t$의 전제는 $\langle e, \operatorname{code}(\vec{x}, a), v \rangle$, $\langle g, \operatorname{code}(\vec{x}, a, v), y \rangle$이고 $t'$의 전제는 $\langle e, \operatorname{code}(\vec{x}, a), v' \rangle$, $\langle g, \operatorname{code}(\vec{x}, a, v'), y' \rangle$이다. 앞의 것이 $Q$에 드므로 $v' = v$이고, 그러면 뒤의 것에서 $y' = y$이다.
- 최소화: $e = \operatorname{code}(5, k, g)$이고 $x = \operatorname{code}(\vec{x})$라 하자. $t$의 전제를 $\langle g, \operatorname{code}(\vec{x}, i), v_i \rangle$($i \le y$), $t'$의 전제를 $\langle g, \operatorname{code}(\vec{x}, i), v'_i \rangle$($i \le y'$)라 하자. $y' < y$라 하면 $\langle g, \operatorname{code}(\vec{x}, y'), v_{y'} \rangle \in Q$이므로 $v_{y'} = v'_{y'} = 0$인데, $y' < y$이므로 $v_{y'} \ne 0$이어야 하여 모순이다. $y < y'$이라 하면 $\langle g, \operatorname{code}(\vec{x}, y), v_y \rangle \in Q$이므로 $v'_y = v_y = 0$인데, $y < y'$이므로 $v'_y \ne 0$이어야 하여 모순이다. 따라서 $y' = y$이다.

따라서 $\operatorname{Ev} \subseteq Q$이다.

**(3)** $e$가 $k$자리 표기일 때 $E_e = \{(\vec{x}, y) : \vec{x} \in W_k, \langle e, \operatorname{code}(\vec{x}), y \rangle \in \operatorname{Ev}\}$로 두면, (2)에 의해 $E_e$는 $k$자리 부분함수이다. $E_e = \operatorname{den}(e)$인 표기 $e$ 전체를 $Q$로 두고 표기의 집합에 닫힘의 (4)를 쓴다. 아래에서 $e$가 어떤 규칙의 결론으로 $\operatorname{Ev}$에 드는지는 (2)의 증명처럼 $(e)_1$과 둘째 성분의 마지막 성분으로 정해진다. 또 $\operatorname{den}(e)$의 식은 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)의 것이다.

$e \in B_{\mathrm{N}}$이면 $\operatorname{Ev}$의 원소 가운데 첫째 성분이 $e$인 것은 $B_{\mathrm{E}}$의 원소뿐이므로 $E_e$는 차례로 $\operatorname{Zero}$, $\operatorname{Succ}$, $\operatorname{Proj}^k_i$이다.

$e = \operatorname{code}(3, n, f, \operatorname{code}(\langle g_1, \dots, g_m \rangle))$이고 $f, g_j \in Q$라 하자. $\vec{x} \in W_n$에서 $E_e(\vec{x}) = y$인 것은 정확히 합성 계산 규칙의 전제가 모두 $\operatorname{Ev}$에 드는 $v_1, \dots, v_m$이 있을 때, 곧 $E_{g_j}(\vec{x}) = v_j$이고 $E_f(v_1, \dots, v_m) = y$일 때이다. $E_{g_j} = \operatorname{den}(g_j)$, $E_f = \operatorname{den}(f)$이므로, $F = \operatorname{den}(f)$, $G_j = \operatorname{den}(g_j)$로 두면 이것은 정확히 $\operatorname{Comp}_n(F, G_1, \dots, G_m)$이 $\vec{x}$에서 정의되고 값이 $y$일 때이다. $m = 0$이면 전제는 $\langle f, 0, y \rangle$ 하나이고 같은 논법이 성립한다. 따라서 $E_e = \operatorname{den}(e)$이다.

$e = \operatorname{code}(4, k + 1, f, g)$이고 $f, g \in Q$라 하자. $h = E_e$가 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 원시 재귀의 두 조건 (i), (ii)를 $\operatorname{den}(f)$, $\operatorname{den}(g)$에 대해 만족함을 보인다. (i) $h$가 $\langle \vec{x}, 0 \rangle$에서 정의되고 값이 $y$인 것은 정확히 첫째 재귀 계산 규칙의 전제 $\langle f, \operatorname{code}(\vec{x}), y \rangle$가 $\operatorname{Ev}$에 들 때, 곧 $\operatorname{den}(f)(\vec{x}) = y$일 때이다. (ii) $h$가 $\langle \vec{x}, a + 1 \rangle$에서 정의되고 값이 $y$인 것은 정확히 둘째 재귀 계산 규칙의 전제가 $\operatorname{Ev}$에 드는 $v$가 있을 때, 곧 $h(\vec{x}, a) = v$이고 $\operatorname{den}(g)(\vec{x}, a, v) = y$일 때이다. 같은 항목의 (3)에 의해 이런 $(k+1)$자리 부분함수는 $\operatorname{Rec}(\operatorname{den}(f), \operatorname{den}(g))$ 하나뿐이므로 $E_e = \operatorname{den}(e)$이다.

$e = \operatorname{code}(5, k, g)$이고 $g \in Q$라 하자. $E_e(\vec{x}) = z$인 것은 정확히 최소화 계산 규칙의 전제가 모두 $\operatorname{Ev}$에 드는 $v_0, \dots, v_z$가 있을 때, 곧 $i \le z$인 모든 $i$에서 $\operatorname{den}(g)$가 $\langle \vec{x}, i \rangle$에서 정의되고 그 값이 $i < z$에서 $0$이 아니며 $i = z$에서 $0$일 때이다. 이것은 $z$가 $\operatorname{den}(g)$의 $\vec{x}$에서의 영점 후보라는 것이고, [[unbounded-minimization|최소화]]의 정의에 의해 정확히 $\operatorname{Mn}(\operatorname{den}(g))$가 $\vec{x}$에서 정의되고 값이 $z$일 때이다. 따라서 $E_e = \operatorname{den}(e)$이다.

닫힘의 (4)에 의해 모든 표기가 $Q$에 든다.
:::

## 예시와 반례

:::example[1 + 1 의 계산]
[[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 예시 '덧셈의 표기'처럼 $p = \operatorname{code}(2, 1, 1)$, $q = \operatorname{code}(2, 3, 3)$, $g = \operatorname{code}(3, 3, \operatorname{code}(1, 1), \operatorname{code}(\langle q \rangle))$, $d = \operatorname{code}(4, 2, p, g)$로 둡니다. $\langle d, \operatorname{code}(1, 1), 2 \rangle \in \operatorname{Ev}$는 다음 여섯 걸음으로 얻습니다.
1. $\langle p, \operatorname{code}(1), 1 \rangle \in B_{\mathrm{E}}$입니다($\operatorname{Proj}^1_1(1) = 1$).
2. 첫째 재귀 계산 규칙($\vec{x} = \langle 1 \rangle$)에 의해 $\langle d, \operatorname{code}(1, 0), 1 \rangle$입니다.
3. $\langle q, \operatorname{code}(1, 0, 1), 1 \rangle \in B_{\mathrm{E}}$입니다($\operatorname{Proj}^3_3(1, 0, 1) = 1$).
4. $\langle \operatorname{code}(1, 1), \operatorname{code}(1), 2 \rangle \in B_{\mathrm{E}}$입니다.
5. 3과 4를 전제로 하는 합성 계산 규칙($m = 1$, $v_1 = 1$)에 의해 $\langle g, \operatorname{code}(1, 0, 1), 2 \rangle$입니다.
6. 2와 5를 전제로 하는 둘째 재귀 계산 규칙($a = 0$, $v = 1$)에 의해 $\langle d, \operatorname{code}(1, 1), 2 \rangle$입니다.

(3)과 일치합니다. $d$는 덧셈을 나타내고 $1 + 1 = 2$입니다.
:::

:::example[최소화 계산의 한 걸음]
$\operatorname{code}(5, 0, p)$는 $p = \operatorname{code}(2, 1, 1)$을 최소화한 $0$자리 표기입니다. $\langle p, \operatorname{code}(0), 0 \rangle \in B_{\mathrm{E}}$이므로 최소화 계산 규칙을 $z = 0$, $v_0 = 0$으로 쓰면 $\langle \operatorname{code}(5, 0, p), 0, 0 \rangle \in \operatorname{Ev}$입니다. 입력의 부호 $0$은 빈 기호열 $\varepsilon$의 부호이고, $z = 0$이면 "$i < z$이면 $v_i \ne 0$"은 따질 $i$가 없습니다.
:::

:::counterexample[길이가 맞지 않는 입력]
$\operatorname{code}(1, 1)$은 $1$자리 표기이므로 (1)에 의해 $\langle \operatorname{code}(1, 1), x, y \rangle \in \operatorname{Ev}$이면 $x$는 길이 $1$인 기호열의 부호입니다. $\operatorname{code}(1, 2)$는 길이 $2$인 기호열 $\langle 1, 2 \rangle$의 부호이고, [[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 길이 $1$인 기호열의 부호가 아닙니다. 따라서 어떤 $y$에서도 $\langle \operatorname{code}(1, 1), \operatorname{code}(1, 2), y \rangle \notin \operatorname{Ev}$입니다. 계산 관계는 표기의 자리 수와 길이가 다른 입력에서는 아무 값도 주지 않습니다.
:::

## 확인 질문

:::check[⟨code(1, 1), code(4), y⟩ ∈ Ev 인 y 는?]
$\langle \operatorname{code}(1, 1), \operatorname{code}(4), 5 \rangle$은 $B_{\mathrm{E}}$의 원소이므로 $\operatorname{Ev}$에 듭니다. (2)에 의해 다른 $y$는 없으므로 $y = 5$입니다. (3)으로 읽으면 $\operatorname{Succ}(4) = 5$입니다.
:::

:::check[(2)의 증명에서 최소화 계산 규칙의 두 결론이 같은 z 를 주는 까닭은?]
두 계산이 $z < z'$을 준다고 하면, 앞의 계산은 $g$를 $\langle \vec{x}, z \rangle$에서 계산한 값이 $0$이라 하고 뒤의 계산은 같은 곳의 값이 $0$이 아니라고 합니다. 같은 입력에서 $g$의 값은 귀납 가정에 의해 하나뿐이므로 모순입니다. 최소화 계산 규칙이 $z$ 앞의 모든 값을 전제로 요구하기 때문에 이 비교를 할 수 있습니다.
:::
