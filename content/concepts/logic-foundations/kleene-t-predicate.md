---
title: 클리니의 T 관계
title_en: Kleene's T Predicate
aliases: [클리니의 T 관계, 클리니 T 술어, 계산 기록, Kleene's T predicate, computation record]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 계산 관계의 형성열, 곧 표기를 입력에서 계산한 걸음들의 기록을 수 하나로 적고, "s 가 표기 e 를 부호가 x 인 입력에서 계산한 기록이다"를 3자리 관계 T(e, x, s) 로, 기록의 마지막 값을 U(s) 로 정한다. T 는 원시 재귀 관계이고 U 는 원시 재귀 함수이다. 계산 관계에 셋 ⟨e, x, y⟩ 가 드는 것은 정확히 T(e, x, s) 이고 U(s) = y 인 기록 s 가 있을 때이다.
requires: [evaluation-relation, notation-for-partial-recursive-functions, code-of-finite-sequence, closure-under-operations, primitive-recursive-relation, primitive-recursive-function, basic-primitive-recursive-functions, partial-functions-of-several-variables, string-of-symbols]
sources:
  - ref: open-logic-project-text
    loc: "Coding Computations 절, content/computability/computability-theory/coding-computations.tex:12–44"
    checked: original
    note: "출처는 어느 계산 모형에서나 계산 가능 함수의 정의를 체계적으로 적고, 주어진 입력에서의 계산의 완전한 기록을 적고, 그것이 바른 기록인지 판정하고, 기록에서 값을 꺼낼 수 있다고 말하고(12–31행), 정의와 기록을 수로 부호화하면 's 가 입력 x 에서 정의 e 의 계산 기록을 부호화한다'는 관계와 '기록 s 의 출력'이라는 함수가 원시 재귀라고 적는다(33–40행). 이 항목은 이 사이트의 표기와 계산 관계에 대해 그 관계와 함수를 정의하고 원시 재귀임을 증명한 것이다. 기록으로는 계산 관계의 형성열을 쓴다. 예시 '1 + 1 의 계산 기록' 이 쓰는 덧셈 표기는 출처의 덧셈 표기 Rec₁[Proj¹₀, Comp_{1,3}[Succ, Proj³₂]](content/computability/recursive-functions/notation-pr-functions.tex:30–43)와 첨자를 1 부터 매기는 것만 다른 같은 표기이다."
  - ref: open-logic-project-text
    loc: "The Normal Form Theorem 절, content/computability/computability-theory/normal-form.tex:38–67"
    checked: original
    note: "출처의 표준형 정리의 증명은 'Proof Sketch' 라고 표시되어 있다(38–54행). 거기서 T(e, x, s) 는 s 가 입력 x 에서 정의 e 의 함수의 계산 열을 부호화할 때 참인 관계이고 U(s) 는 그 계산 열의 결과이며, 둘 다 원시 재귀라고 적는다(46–53행). 엄밀한 증명에는 계산 모형을 정하고 정의와 계산 열의 부호화를 자세히 해야 한다고 적는다(57–61행). 이 항목의 T 와 U 는 그 스케치의 T 와 U 를 이 사이트의 표기에 대해 정한 것이다."
  - ref: mathlib4-computability
    loc: "Mathlib/Computability/PartrecCode.lean, evaln(561–599), evaln_sound(649), evaln_complete(702), primrec_evaln(938)"
    checked: original
    note: "mathlib 은 계산 기록 대신, 계산 중에 k 이상인 수를 만나면 실패하는 평가 evaln k c n(Option ℕ 값)을 두고(설명 561–564행, 정의 565–599행), 그 값이 eval 의 값이라는 것(649행), eval 의 값이면 어떤 k 에서 evaln 의 값이라는 것(702행), evaln 이 원시 재귀라는 것(938행)을 형식 증명한다. 이 항목의 (1), (2)와 같은 구실을 하는 사실들이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 줄 범위와 표준형 증명 스케치의 위치, 0자리 Zero 의 표기를 확인"
updated: 2026-12-17
---

:::statement
계산 관계 $\operatorname{Ev}$, $B_{\mathrm{E}}$, $R_{\mathrm{E}}$와 계산 규칙은 [[evaluation-relation|계산 관계]]의 것이고, 표기, $k$자리 표기, $\operatorname{den}(e)$는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 것이다. $\operatorname{code}$, $\operatorname{last}$, 길이 $\operatorname{lh}$, 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이고, $(R, B)$-형성열과 "$x$의 형성열"은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. $k$자리 관계, 원시 재귀 관계는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, $W_k$와 정의된다는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 아래에서 형성열은 $W_3$ 위의 $(R_{\mathrm{E}}, B_{\mathrm{E}})$-형성열이다.

**클리니의 T 관계.** 수 $e$, $x$, $s$에 대하여, $r \ge 1$이고 마지막 항 $t_r$이 어떤 $y$로 $\langle e, x, y \rangle$인 형성열 $\langle t_1, \dots, t_r \rangle$이 있어
$$
s = \operatorname{code}(\langle \operatorname{code}(t_1), \dots, \operatorname{code}(t_r) \rangle)
$$
일 때 $\mathrm{T}(e, x, s)$라 쓰고, 이런 $\langle e, x, s \rangle$ 전체의 $3$자리 관계 $\mathrm{T}$를 **클리니의 T 관계**(Kleene's T predicate)라 한다. 이때 $s$를 표기 $e$를 부호가 $x$인 입력에서 계산한 **기록**이라 부른다. 모든 수 $s$에서
$$
\mathrm{U}(s) = (\operatorname{last}(s))_3
$$
인 $1$자리 함수를 $\mathrm{U}$로 쓴다. $k \ge 0$일 때 $\mathrm{T}(e, \operatorname{code}(\vec{x}), s)$인 $\langle e, \vec{x}, s \rangle$($\vec{x} \in W_k$) 전체의 $(k+2)$자리 관계를 $\mathrm{T}_k$로 쓴다.

다음이 성립한다.

1. (원시 재귀성) $\mathrm{T}$는 원시 재귀인 $3$자리 관계이고, $\mathrm{T}_k$는 원시 재귀인 $(k+2)$자리 관계이며, $\mathrm{U}$는 $1$자리 원시 재귀 함수이다.
2. (계산 관계와의 관계) $\mathrm{T}(e, x, s)$이면 $\langle e, x, \mathrm{U}(s) \rangle \in \operatorname{Ev}$이다. 거꾸로 $\langle e, x, y \rangle \in \operatorname{Ev}$이면 $\mathrm{T}(e, x, s)$이고 $\mathrm{U}(s) = y$인 $s$가 있다. 따라서 $\langle e, x, y \rangle \in \operatorname{Ev}$인 것은 정확히 $\mathrm{T}(e, x, s)$이고 $\mathrm{U}(s) = y$인 $s$가 있을 때이다.
3. (표기가 나타내는 부분함수) $e$가 $k$자리 표기이고 $\vec{x} \in W_k$이면, $\operatorname{den}(e)$가 $\vec{x}$에서 정의되는 것은 정확히 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있을 때이고, 그때 $\mathrm{T}_k(e, \vec{x}, s)$인 모든 $s$에서 $\mathrm{U}(s) = \operatorname{den}(e)(\vec{x})$이다. $e$가 $k$자리 표기가 아니면, 어떤 $\vec{x} \in W_k$와 $s$에서도 $\mathrm{T}_k(e, \vec{x}, s)$가 아니다.
:::

:::english
$\operatorname{Ev}$, $B_{\mathrm{E}}$, $R_{\mathrm{E}}$ are as in "the evaluation relation"; notations and $\operatorname{den}(e)$ as in "notations for partial recursive functions"; $\operatorname{code}$, $\operatorname{last}$, $\operatorname{lh}$, $(m)_i$ as in "codes of finite sequences"; formation sequences as in "closure under rules". Formation sequences below are $(R_{\mathrm{E}}, B_{\mathrm{E}})$-formation sequences over $W_3$.

**Kleene's T predicate.** Write $\mathrm{T}(e, x, s)$ if there is a formation sequence $\langle t_1, \dots, t_r \rangle$ with $r \ge 1$ whose last term is $\langle e, x, y \rangle$ for some $y$ and $s = \operatorname{code}(\langle \operatorname{code}(t_1), \dots, \operatorname{code}(t_r) \rangle)$; such an $s$ is a **record** of the computation of $e$ on the input coded by $x$. Let $\mathrm{U}(s) = (\operatorname{last}(s))_3$, and let $\mathrm{T}_k(e, \vec{x}, s)$ mean $\mathrm{T}(e, \operatorname{code}(\vec{x}), s)$ for $\vec{x} \in W_k$.

The following hold.

1. $\mathrm{T}$ and $\mathrm{T}_k$ are primitive recursive relations, and $\mathrm{U}$ is a primitive recursive function.
2. If $\mathrm{T}(e, x, s)$, then $\langle e, x, \mathrm{U}(s) \rangle \in \operatorname{Ev}$. Conversely, if $\langle e, x, y \rangle \in \operatorname{Ev}$, then $\mathrm{T}(e, x, s)$ and $\mathrm{U}(s) = y$ for some $s$.
3. If $e$ is a $k$-place notation and $\vec{x} \in W_k$, then $\operatorname{den}(e)$ is defined at $\vec{x}$ iff $\mathrm{T}_k(e, \vec{x}, s)$ for some $s$, and then $\mathrm{U}(s) = \operatorname{den}(e)(\vec{x})$ for every such $s$. If $e$ is not a $k$-place notation, then $\mathrm{T}_k(e, \vec{x}, s)$ holds for no $\vec{x} \in W_k$ and no $s$.
:::

## 직관

[[evaluation-relation|계산 관계]]의 원소 $\langle e, x, y \rangle$ 하나를 얻으려면 기본 함수의 값에서 시작해 계산 규칙을 몇 번 거쳐야 합니다. 그 걸음들을 순서대로 늘어놓은 것이 형성열이고, 형성열 전체를 수 하나 $s$로 적은 것이 계산의 기록입니다. 기록이 있으면 계산이 끝났다는 것이고, 기록의 마지막 줄에서 값을 읽을 수 있습니다. 그 값이 $\mathrm{U}(s)$입니다.

(1)이 이 항목의 핵심입니다. 어떤 수 $s$가 바른 기록인지는 "각 줄이 출발점이거나, 앞의 줄들에서 규칙 하나로 나온다"를 줄마다 확인하면 됩니다. "앞의 줄"을 찾는 일은 위치 $p < j$를 훑는 일이고, 그 밖의 찾기도 줄에 적힌 수(최소화의 줄이면 셋째 성분) 이하의 범위를 훑을 뿐이므로, 끝이 정해진 찾기만으로 판정이 끝납니다. 계산 자체는 끝나지 않을 수 있지만, 기록이 주어지면 그것을 검사하는 일은 늘 끝납니다.

## 성질의 증명

:::proof
"부호의 (n)"은 [[code-of-finite-sequence|유한열의 부호]]의 (n)이고, "닫힘의 (n)"은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (n)이다. 부호의 (1)에 의해 모든 수는 정확히 하나의 기호열의 부호이고, 부호의 (3)(ii), (iii)에 의해 $s = \operatorname{code}(\langle c_1, \dots, c_r \rangle)$이면 $\operatorname{lh}(s) = r$, $(s)_j = c_j$이다. 특히 $\operatorname{lh}(c) = 3$인 수 $c$는 정확히 하나의 $t \in W_3$의 부호이고 $t = \langle (c)_1, (c)_2, (c)_3 \rangle$이다.

**(1)** 수 $s$, $j$, $a$에 대한 다음 관계를 정한다. 아래에서 $c = (s)_j$, $e = (c)_1$, $x = (c)_2$, $y = (c)_3$이고, $u_p = (s)_p$이다.
- $\operatorname{In}(s, j, a)$: $1 \le p < j$이고 $u_p = a$인 $p$가 있다. ("$a$가 $j$번째보다 앞에 나온다.")
- $\operatorname{B}(c)$: 다음 셋 가운데 하나이다. (a) $e = \operatorname{code}(0, 0)$, $x = 0$, $y = 0$. (b) $e = \operatorname{code}(1, 1)$, $\operatorname{lh}(x) = 1$, $y = (x)_1 + 1$. (c) $\operatorname{lh}(e) = 3$, $(e)_1 = 2$, $1 \le (e)_3 \le (e)_2$, $\operatorname{lh}(x) = (e)_2$, $y = (x)_{(e)_3}$.
- $\operatorname{K}_3(s, j)$: $\operatorname{lh}(e) = 4$, $(e)_1 = 3$이고, $1 \le p < j$인 어떤 $p$에서 다음이 모두 성립한다. $\operatorname{lh}(u_p) = 3$, $(u_p)_1 = (e)_3$, $(u_p)_3 = y$, $\operatorname{lh}((u_p)_2) = \operatorname{lh}((e)_4)$이고, $1 \le i \le \operatorname{lh}((e)_4)$인 모든 $i$에서 $\operatorname{In}(s, j, \operatorname{code}(g_i, x, v_i))$이다. 여기서 $g_i = ((e)_4)_i$, $v_i = ((u_p)_2)_i$이다.
- $\operatorname{K}_4(s, j)$: $\operatorname{lh}(e) = 4$, $(e)_1 = 4$이고 다음 둘 가운데 하나이다. (a) $\operatorname{last}(x) = 0$이고 $\operatorname{In}(s, j, \operatorname{code}((e)_3, \operatorname{init}(x), y))$. (b) $\operatorname{last}(x) \ge 1$이고, $1 \le p < j$인 어떤 $p$에서 $\operatorname{lh}(u_p) = 3$, $(u_p)_1 = e$, $(u_p)_2 = \operatorname{app}(\operatorname{init}(x), \operatorname{last}(x) \mathbin{\dot{-}} 1)$이며, $x' = \operatorname{app}((u_p)_2, (u_p)_3)$로 두면 $\operatorname{In}(s, j, \operatorname{code}((e)_4, x', y))$.
- $\operatorname{K}_5(s, j)$: $\operatorname{lh}(e) = 3$, $(e)_1 = 5$이고, $i \le y$인 모든 $i$에서 $1 \le p < j$인 어떤 $p$가 있어 $\operatorname{lh}(u_p) = 3$, $(u_p)_1 = (e)_3$, $(u_p)_2 = \operatorname{app}(x, i)$이며, $i < y$이면 $(u_p)_3 \ne 0$이고 $i = y$이면 $(u_p)_3 = 0$이다.
- $\operatorname{F}(s)$: $1 \le j \le \operatorname{lh}(s)$인 모든 $j$에서 $\operatorname{lh}((s)_j) = 3$이고, $\operatorname{B}((s)_j)$이거나 "$e$가 표기이고 $\operatorname{lh}(x) = (e)_2$이며 $\operatorname{K}_3(s, j)$, $\operatorname{K}_4(s, j)$, $\operatorname{K}_5(s, j)$ 가운데 하나"이다.

$\operatorname{app}$, $\operatorname{init}$, $\operatorname{last}$, $\operatorname{lh}$, $(m)_i$, 길이 $3$인 기호열의 부호는 원시 재귀 함수이고(부호의 (4)), "$e$가 표기이다"는 원시 재귀 관계이다([[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (2)). 위의 관계에 나오는 한정은 모두 $p < j$, $i \le y$, $1 \le i \le \operatorname{lh}(\cdot)$, $1 \le j \le \operatorname{lh}(s)$처럼 끝이 원시 재귀 함수의 값인 유계 한정이다. 따라서 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)–(4)와 부호의 (5)에 의해 $\operatorname{In}$, $\operatorname{B}$, $\operatorname{K}_3$, $\operatorname{K}_4$, $\operatorname{K}_5$, $\operatorname{F}$는 원시 재귀 관계이다.

다음으로 $\operatorname{F}(s)$인 것은 정확히 $s = \operatorname{code}(\langle \operatorname{code}(t_1), \dots, \operatorname{code}(t_r) \rangle)$인 형성열 $\langle t_1, \dots, t_r \rangle$이 있을 때임을 보인다. $s$를 $\langle c_1, \dots, c_r \rangle$의 부호라 하자. $\operatorname{F}(s)$의 첫 조건은 모든 $c_j$가 어떤 $t_j \in W_3$의 부호라는 것이다. 그때 $j$번째 줄에서의 나머지 조건이, 형성열의 정의에 있는 "$t_j \in B_{\mathrm{E}}$이거나, 전제가 모두 $\langle t_1, \dots, t_{j-1} \rangle$에 나오는 $R_{\mathrm{E}}$의 규칙의 결론이 $t_j$이다"와 같음을 보이면 된다. $\operatorname{In}(s, j, \operatorname{code}(t))$는 "$t$가 $\langle t_1, \dots, t_{j-1} \rangle$에 나온다"와 같다($\operatorname{code}$가 단사이므로).
- $\operatorname{B}(c_j)$는 $t_j \in B_{\mathrm{E}}$와 같다. (c)에서 $x$는 길이 $(e)_2$인 기호열 $\vec{x}$의 부호이고 $(x)_{(e)_3}$이 그 $(e)_3$번째 성분이다.
- 합성 계산 규칙: $e = \operatorname{code}(3, n, f, \operatorname{code}(\langle g_1, \dots, g_m \rangle))$가 표기이고 $x$가 $W_n$의 원소의 부호이면, $t_j = \langle e, x, y \rangle$가 앞에 나오는 전제로 이 규칙의 결론인 것은 정확히 앞에 $\langle f, w, y \rangle$ 꼴의 줄 $t_p$가 있고 $w$가 길이 $m$인 기호열 $\langle v_1, \dots, v_m \rangle$의 부호이며 모든 $\langle g_i, x, v_i \rangle$가 앞에 나올 때이다. 이것이 $\operatorname{K}_3(s, j)$이다. $\operatorname{K}_3$은 $v_i$를 $w = (u_p)_2$의 성분으로 읽는다.
- 재귀 계산 규칙: $e = \operatorname{code}(4, k + 1, f, g)$가 표기이고 $\operatorname{lh}(x) = k + 1$이면 $x = \operatorname{code}(\vec{x}, b)$이고 $\operatorname{init}(x) = \operatorname{code}(\vec{x})$, $\operatorname{last}(x) = b$이다(부호의 (1)). $b = 0$이면 첫째 규칙의 전제는 $\langle f, \operatorname{code}(\vec{x}), y \rangle$이고 이것이 $\operatorname{K}_4$의 (a)이다. $b = a + 1$이면 둘째 규칙의 전제는 앞에 나오는 $\langle e, \operatorname{code}(\vec{x}, a), v \rangle$와 $\langle g, \operatorname{code}(\vec{x}, a, v), y \rangle$이고, $\operatorname{code}(\vec{x}, a) = \operatorname{app}(\operatorname{init}(x), a)$, $\operatorname{code}(\vec{x}, a, v) = \operatorname{app}(\operatorname{code}(\vec{x}, a), v)$이므로 이것이 $\operatorname{K}_4$의 (b)이다.
- 최소화 계산 규칙: $e = \operatorname{code}(5, k, g)$가 표기이고 $\operatorname{lh}(x) = k$이면, 규칙의 전제가 모두 앞에 나오는 $v_0, \dots, v_y$가 있으면 $\operatorname{K}_5(s, j)$이다. 거꾸로 $\operatorname{K}_5(s, j)$이면 $i \le y$마다 조건을 만족하는 가장 작은 $p$를 잡아 $v_i = (u_p)_3$으로 두면 규칙의 전제가 모두 앞에 나온다.

그러면 $\mathrm{T}(e, x, s)$인 것은 정확히 $\operatorname{F}(s)$이고, $\operatorname{lh}(s) \ge 1$이며, $\operatorname{lh}(\operatorname{last}(s)) = 3$, $(\operatorname{last}(s))_1 = e$, $(\operatorname{last}(s))_2 = x$일 때이다. 이것은 원시 재귀 관계이다. $\mathrm{U}$는 $\langle m, i \rangle$에서 값이 $(m)_i$인 $2$자리 원시 재귀 함수의 $m$ 자리에 $\operatorname{last}(s)$를, $i$ 자리에 상수 $3$을 넣은 합성이므로 원시 재귀 함수이다. $\mathrm{T}_k$는 $\mathrm{T}$의 둘째 자리에 길이 $k$인 $\vec{x}$에서 값이 $\operatorname{code}(\vec{x})$인 $k$자리 원시 재귀 함수(부호의 (4))를 넣은 것이므로 [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 원시 재귀 관계이다.

**(2)** $\mathrm{T}(e, x, s)$이고 $s$가 형성열 $\langle t_1, \dots, t_r \rangle$의 부호들의 부호이면, $\operatorname{last}(s) = \operatorname{code}(t_r)$이고 $t_r = \langle e, x, y \rangle$이므로 $\mathrm{U}(s) = y$이다. 닫힘의 (9)(iv)에 의해 형성열의 항은 $\operatorname{Ev}$의 원소이므로 $\langle e, x, \mathrm{U}(s) \rangle \in \operatorname{Ev}$이다. 거꾸로 $\langle e, x, y \rangle \in \operatorname{Ev}$이면 닫힘의 (9)(v)에 의해 $\langle e, x, y \rangle$의 형성열 $\langle t_1, \dots, t_r \rangle$이 있고, $s = \operatorname{code}(\langle \operatorname{code}(t_1), \dots, \operatorname{code}(t_r) \rangle)$로 두면 $\mathrm{T}(e, x, s)$이고 $\mathrm{U}(s) = y$이다.

**(3)** $e$가 $k$자리 표기이고 $\vec{x} \in W_k$라 하자. $\operatorname{den}(e)$가 $\vec{x}$에서 정의되고 값이 $y$이면 [[evaluation-relation|계산 관계]]의 (3)에 의해 $\langle e, \operatorname{code}(\vec{x}), y \rangle \in \operatorname{Ev}$이고, (2)에 의해 $\mathrm{T}_k(e, \vec{x}, s)$인 $s$가 있다. 거꾸로 $\mathrm{T}_k(e, \vec{x}, s)$이면 (2)에 의해 $\langle e, \operatorname{code}(\vec{x}), \mathrm{U}(s) \rangle \in \operatorname{Ev}$이고, 같은 항목의 (3)에 의해 $\operatorname{den}(e)$는 $\vec{x}$에서 정의되고 값이 $\mathrm{U}(s)$이다. 이 값은 $s$에 따르지 않는다.

$\mathrm{T}_k(e, \vec{x}, s)$이면 (2)에 의해 $\langle e, \operatorname{code}(\vec{x}), \mathrm{U}(s) \rangle \in \operatorname{Ev}$이므로, [[evaluation-relation|계산 관계]]의 (1)에 의해 $e$는 표기이고 $\operatorname{code}(\vec{x}) = \operatorname{code}(\vec{x}')$인 $\vec{x}' \in W_{(e)_2}$가 있다. $\operatorname{code}$가 단사이므로 $\vec{x} = \vec{x}'$이고 $(e)_2 = k$이다. 곧 $e$는 $k$자리 표기이다.
:::

## 예시와 반례

:::example[1 + 1 의 계산 기록]
$p = \operatorname{code}(2, 1, 1)$, $q = \operatorname{code}(2, 3, 3)$, $g = \operatorname{code}(3, 3, \operatorname{code}(1, 1), \operatorname{code}(\langle q \rangle))$, $d = \operatorname{code}(4, 2, p, g)$로 둡니다. 표기의 규칙에 의해 $p$, $q$는 사영의 표기, $g$는 $3$자리 합성 표기, $d$는 $2$자리 재귀 표기입니다. 다음 여섯 걸음 $t_1, \dots, t_6$은 각각 $B_{\mathrm{E}}$의 원소이거나 앞의 걸음을 전제로 하는 $R_{\mathrm{E}}$의 규칙의 결론입니다([[evaluation-relation|계산 관계]]의 정의).

1. $t_1 = \langle p, \operatorname{code}(1), 1 \rangle$: $B_{\mathrm{E}}$의 셋째 꼴의 원소입니다($k = 1$, $i = 1$).
2. $t_2 = \langle d, \operatorname{code}(1, 0), 1 \rangle$: $t_1$을 전제로 하는 첫째 재귀 계산 규칙의 결론입니다.
3. $t_3 = \langle q, \operatorname{code}(1, 0, 1), 1 \rangle$: $B_{\mathrm{E}}$의 셋째 꼴의 원소입니다($k = 3$, $i = 3$).
4. $t_4 = \langle \operatorname{code}(1, 1), \operatorname{code}(1), 2 \rangle$: $B_{\mathrm{E}}$의 둘째 꼴의 원소입니다($a = 1$).
5. $t_5 = \langle g, \operatorname{code}(1, 0, 1), 2 \rangle$: $t_3$, $t_4$를 전제로 하는 합성 계산 규칙의 결론입니다.
6. $t_6 = \langle d, \operatorname{code}(1, 1), 2 \rangle$: $t_2$, $t_5$를 전제로 하는 둘째 재귀 계산 규칙($a = 0$, $v = 1$)의 결론입니다.

따라서 $\langle t_1, \dots, t_6 \rangle$은 형성열이고 마지막 걸음은 $\langle d, \operatorname{code}(1, 1), 2 \rangle$입니다. 계산 관계의 예시 '1 + 1 의 계산'과 같은 계산입니다.
$$
s = \operatorname{code}(\langle \operatorname{code}(t_1), \dots, \operatorname{code}(t_6) \rangle)
$$
로 두면 $\mathrm{T}_2(d, 1, 1, s)$이고 $\mathrm{U}(s) = 2$입니다. 이 $s$는 매우 큰 수이지만, 원시 재귀 관계 $\mathrm{T}$로 판정하는 데는 걸음마다 앞의 걸음을 훑는 일만 하면 됩니다.
:::

:::counterexample[마지막 줄만 남긴 기록]
위의 예에서 마지막 걸음만 남긴 $s' = \operatorname{code}(\langle \operatorname{code}(t_6) \rangle)$은 기록이 아닙니다. 길이 $1$인 열 $\langle t_6 \rangle$이 형성열이려면 $t_6$이 $B_{\mathrm{E}}$의 원소이거나 전제가 없는 규칙의 결론이어야 합니다. 그런데 $t_6$의 첫째 성분 $d$의 꼬리표는 $4$이므로 $B_{\mathrm{E}}$의 원소가 아니고, 재귀 계산 규칙은 늘 전제가 하나 이상입니다. 따라서 $\mathrm{T}_2(d, 1, 1, s')$이 아닙니다. 결과가 맞더라도 그것에 이르는 걸음이 모두 적혀 있어야 기록입니다.
:::

:::example[기록이 없는 표기]
[[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (4)에 의해 $\operatorname{den}(e) = \emptyset$인 $1$자리 표기 $e$가 있습니다. (3)에 의해 이 $e$와 어떤 $x$, $s$에서도 $\mathrm{T}_1(e, x, s)$가 아닙니다. 이 표기의 계산은 어느 입력에서도 끝나지 않으므로 기록이 하나도 없습니다.
:::

## 확인 질문

:::check[T(e, x, s) 이고 T(e, x, s′) 이면 U(s) = U(s′) 인가?]
그렇습니다. (2)에 의해 $\langle e, x, \mathrm{U}(s) \rangle$와 $\langle e, x, \mathrm{U}(s') \rangle$가 모두 $\operatorname{Ev}$에 들고, [[evaluation-relation|계산 관계]]의 (2)에 의해 셋째 성분은 하나뿐입니다. 같은 계산의 기록은 여럿일 수 있지만(예를 들어 같은 줄을 두 번 적은 것) 결과는 같습니다.
:::

:::check[T 를 판정할 때 "기록에 나오는 수가 얼마 이하인가"를 따로 정하지 않아도 되는 까닭은?]
(1)의 증명에서 모든 한정은 기록의 위치 $p < j$나 성분의 위치, 또는 줄의 셋째 성분 $y$ 이하의 $i$에 대한 것입니다. 이 끝은 모두 $s$에서 원시 재귀 함수로 얻는 수이므로, 따로 상계를 정하지 않아도 유계 한정이 됩니다. 기록이 계산에 필요한 모든 중간값을 이미 담고 있기 때문입니다.
:::
