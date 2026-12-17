---
title: 값의 경로 재귀와 동시 재귀
title_en: Course-of-Values Recursion and Simultaneous Recursion
aliases: [값의 경로 재귀, 경로 재귀, 앞 값 전체에 대한 재귀, 동시 재귀, 연립 재귀, course-of-values recursion, simultaneous recursion, history function]
kind: theorem
field: logic-foundations
msc: ["03D20"]
level: undergrad
proof: full
summary: 함수 h 의 0 부터 y − 1 까지의 값을 늘어놓은 열의 부호를 h 의 값의 경로 cv_h 라 한다. y 에서의 값을 y 와 그 부호(와 나머지 인자)의 함수 g 로 정하는 식을 만족하는 h 는 정확히 하나이고, g 가 원시 재귀이면 h 도 원시 재귀이다(값의 경로 재귀). 앞의 아무 자리 하나의 값을 부르는 재귀, 관계의 값의 경로 재귀, 함수 여럿을 함께 정하는 동시 재귀도 원시 재귀 함수를 준다.
requires: [code-of-finite-sequence, pairing-on-nonnegative-integers, string-of-symbols, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, division-and-primes-are-primitive-recursive, power-of-a-real-number, fibonacci-numbers, function, prime-number, well-ordering-principle, mathematical-induction, strong-induction]
sources:
  - ref: open-logic-project-text
    loc: "Other Recursions 절, content/computability/recursive-functions/other-recursions.tex:12–66"
    checked: original
    note: "아래에서 x 는 출처의 인자의 열(출처의 기호로는 화살표를 얹은 x)을 가리킨다. 출처는 두 함수의 동시 재귀를 h_0, h_1 의 네 등식으로 보이고(16–21행), 값의 경로 재귀를 h(x, y+1) = g(x, y, ⟨h(x, 0), …, h(x, y)⟩) 꼴(26–29행)과, 그것을 줄인 h(x, y) = g(x, y, ⟨h(x, 0), …, h(x, y−1)⟩) 꼴(31–35행, y = 0 이면 마지막 인자는 빈 열)로 적는다. 이 항목의 (2)는 뒤의 꼴이다. 출처는 그 쓰임으로 앞의 자리 k(x, y) < y 하나의 값을 부르는 정의(40–47행)를 든다. 이 항목의 (3)이 그 꼴이고, 자리 수 k 와 겹치지 않게 그 함수를 d 로 썼다. 출처는 이 재귀들이 원시 재귀 함수를 준다는 것을 증명하지 않고, 짝짓기와 열의 부호로 정당화할 수 있다고 하며(12–13행) 보통의 원시 재귀로 얻는 방법을 생각해 보라고만 한다(57–58행). 이 항목은 (2)를 열의 부호를 쌓는 보조 함수의 원시 재귀로, (3)과 (4)를 (2)로, (5)를 길이 n 인 열의 부호의 원시 재귀로 증명했다. 출처는 동시 재귀를 두 함수에서만 보이고, 이 항목의 (5)는 n ≥ 1 개의 함수로 진술한다. 관계의 값의 경로 재귀 (4)는 출처의 이 절에 없는 꼴이다. 출처의 Problem(50–55행)은 나머지 함수 r(x, y) 를 값의 경로 재귀로 정의하라는 것인데, 그 r 은 x 를 y 로 나누고 r(x, 0) = 0 으로 두어 division-and-primes-are-primitive-recursive 의 rem 과 인자 순서와 0 에서의 값이 다르다. 출처가 끝에 드는, 재귀하면서 매개변수를 바꾸는 꼴(58–66행)은 이 항목에 싣지 않았다. 예시 '반씩 줄이는 재귀'는 출처 40–47행의 꼴에 k(y) = ⌊y/2⌋ 를 넣은 것이고, 예시 '피보나치 수의 동시 재귀'는 출처 16–21행의 두 함수 동시 재귀의 한 경우이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 부호의 계산과 출처 위치를 원문으로 확인"
updated: 2026-12-17
---

:::statement
$k$자리 함수·관계, $\vec{x}$와 그 표기, 원시 재귀 함수·관계, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Proj}^k_i$, $\operatorname{Const}^n_c$, 특성함수 $\chi_R$은 [[primitive-recursive-function|원시 재귀 함수]], [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]], [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. $\operatorname{code}$, $\operatorname{app}$, 길이 $\operatorname{lh}$, 성분 $(m)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 것이다. 아래에서 $k \ge 0$이고, $\vec{x}$는 길이 $k$인 기호열이며, $y, z \in \mathbb{Z}_{\ge 0}$이다.

**값의 경로.** $h$가 $(k+1)$자리 함수일 때, $\langle \vec{x}, y \rangle$에서의 값이 길이 $y$이고 $1 \le i \le y$인 $i$번째 성분이 $h(\vec{x}, i - 1)$인 기호열의 부호, 곧
$$
\operatorname{code}(\langle h(\vec{x}, 0), \dots, h(\vec{x}, y - 1) \rangle)
$$
인 $(k+1)$자리 함수를 $\operatorname{cv}_h$로 쓰고, $h$의 **값의 경로**(course of values)라 한다. $y = 0$이면 그 기호열은 $\varepsilon$이므로 $\operatorname{cv}_h(\vec{x}, 0) = 0$이다.

다음이 성립한다.

1. (값의 경로의 성질) $h$가 $(k+1)$자리 함수이면 다음이 성립한다.
   - (i) $\operatorname{cv}_h(\vec{x}, 0) = 0$이고 $\operatorname{cv}_h(\vec{x}, y + 1) = \operatorname{app}(\operatorname{cv}_h(\vec{x}, y), h(\vec{x}, y))$이다.
   - (ii) $\operatorname{lh}(\operatorname{cv}_h(\vec{x}, y)) = y$이고, $z < y$이면 $(\operatorname{cv}_h(\vec{x}, y))_{z+1} = h(\vec{x}, z)$이며 $h(\vec{x}, z) < \operatorname{cv}_h(\vec{x}, y)$이다.
   - (iii) $h$가 원시 재귀 함수이면 $\operatorname{cv}_h$도 원시 재귀 함수이다.
2. (값의 경로 재귀) $g$가 $(k+2)$자리 함수이면, $(k+1)$자리 함수 $h$로서 길이 $k$인 모든 $\vec{x}$와 모든 $y$에서
   $$
   h(\vec{x}, y) = g(\vec{x}, y, \operatorname{cv}_h(\vec{x}, y))
   $$
   인 것이 정확히 하나 있다. $g$가 원시 재귀 함수이면 이 $h$도 원시 재귀 함수이다.
3. (앞의 한 자리를 부르는 재귀) $f$가 $k$자리, $g$가 $(k+2)$자리, $d$가 $(k+1)$자리 함수이면, $(k+1)$자리 함수 $h$로서 길이 $k$인 모든 $\vec{x}$와 모든 $y$에서, $d(\vec{x}, y) < y$이면
   $$
   h(\vec{x}, y) = g(\vec{x}, y, h(\vec{x}, d(\vec{x}, y)))
   $$
   이고 $d(\vec{x}, y) \ge y$이면 $h(\vec{x}, y) = f(\vec{x})$인 것이 정확히 하나 있다. $f$, $g$, $d$가 원시 재귀 함수이면 이 $h$도 원시 재귀 함수이다.
4. (관계의 값의 경로 재귀) $S$가 $(k+2)$자리 관계이면, $(k+1)$자리 관계 $R$로서 길이 $k$인 모든 $\vec{x}$와 모든 $y$에서 "$R(\vec{x}, y)$인 것은 정확히 $S(\vec{x}, y, \operatorname{cv}_{\chi_R}(\vec{x}, y))$일 때"인 것이 정확히 하나 있다. $S$가 원시 재귀 관계이면 이 $R$도 원시 재귀 관계이다.
5. (동시 재귀) $n \ge 1$이고 $f_1, \dots, f_n$이 $k$자리 함수, $g_1, \dots, g_n$이 $(k+1+n)$자리 함수이면, $(k+1)$자리 함수 $h_1, \dots, h_n$으로서 $1 \le j \le n$인 모든 $j$, 길이 $k$인 모든 $\vec{x}$, 모든 $y$에서
   $$
   \begin{aligned}
   h_j(\vec{x}, 0) &= f_j(\vec{x}), \\
   h_j(\vec{x}, y + 1) &= g_j(\vec{x}, y, h_1(\vec{x}, y), \\
   &\qquad \dots, h_n(\vec{x}, y))
   \end{aligned}
   $$
   인 것이 정확히 한 벌 있다. $f_1, \dots, f_n$, $g_1, \dots, g_n$이 모두 원시 재귀 함수이면 $h_1, \dots, h_n$도 모두 원시 재귀 함수이다.
:::

:::english
$k$-place functions and relations, $\vec{x}$ and its notation, primitive recursive functions and relations, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Proj}^k_i$, $\operatorname{Const}^n_c$ and the characteristic function $\chi_R$ are as in "primitive recursive function", "addition, multiplication, powers and truncated subtraction are primitive recursive" and "primitive recursive relation". $\operatorname{code}$, $\operatorname{app}$, the length $\operatorname{lh}$ and the components $(m)_i$ are as in "code of a finite sequence". Below, $k \ge 0$, $\vec{x}$ is a string of length $k$, and $y, z \in \mathbb{Z}_{\ge 0}$.

**Course of values.** For a $(k+1)$-place function $h$, the $(k+1)$-place function whose value at $\langle \vec{x}, y \rangle$ is the code of the string of length $y$ whose $i$th entry ($1 \le i \le y$) is $h(\vec{x}, i - 1)$, that is $\operatorname{code}(\langle h(\vec{x}, 0), \dots, h(\vec{x}, y - 1) \rangle)$, is denoted $\operatorname{cv}_h$ and called the **course of values** of $h$. For $y = 0$ the string is $\varepsilon$, so $\operatorname{cv}_h(\vec{x}, 0) = 0$.

The following hold.

1. (Properties of the course of values) If $h$ is a $(k+1)$-place function, then:
   - (i) $\operatorname{cv}_h(\vec{x}, 0) = 0$ and $\operatorname{cv}_h(\vec{x}, y + 1) = \operatorname{app}(\operatorname{cv}_h(\vec{x}, y), h(\vec{x}, y))$.
   - (ii) $\operatorname{lh}(\operatorname{cv}_h(\vec{x}, y)) = y$, and for $z < y$, $(\operatorname{cv}_h(\vec{x}, y))_{z+1} = h(\vec{x}, z)$ and $h(\vec{x}, z) < \operatorname{cv}_h(\vec{x}, y)$.
   - (iii) If $h$ is primitive recursive, so is $\operatorname{cv}_h$.
2. (Course-of-values recursion) If $g$ is a $(k+2)$-place function, there is exactly one $(k+1)$-place function $h$ with $h(\vec{x}, y) = g(\vec{x}, y, \operatorname{cv}_h(\vec{x}, y))$ for all $\vec{x}$ of length $k$ and all $y$. If $g$ is primitive recursive, so is this $h$.
3. (Recursion calling one earlier place) If $f$ is $k$-place, $g$ is $(k+2)$-place and $d$ is $(k+1)$-place, there is exactly one $(k+1)$-place function $h$ such that for all $\vec{x}$ of length $k$ and all $y$, $h(\vec{x}, y) = g(\vec{x}, y, h(\vec{x}, d(\vec{x}, y)))$ if $d(\vec{x}, y) < y$ and $h(\vec{x}, y) = f(\vec{x})$ if $d(\vec{x}, y) \ge y$. If $f$, $g$, $d$ are primitive recursive, so is this $h$.
4. (Course-of-values recursion for relations) If $S$ is a $(k+2)$-place relation, there is exactly one $(k+1)$-place relation $R$ such that $R(\vec{x}, y)$ holds exactly when $S(\vec{x}, y, \operatorname{cv}_{\chi_R}(\vec{x}, y))$, for all $\vec{x}$ of length $k$ and all $y$. If $S$ is primitive recursive, so is this $R$.
5. (Simultaneous recursion) If $n \ge 1$, $f_1, \dots, f_n$ are $k$-place functions and $g_1, \dots, g_n$ are $(k+1+n)$-place functions, there is exactly one tuple of $(k+1)$-place functions $h_1, \dots, h_n$ with $h_j(\vec{x}, 0) = f_j(\vec{x})$ and $h_j(\vec{x}, y + 1) = g_j(\vec{x}, y, h_1(\vec{x}, y), \dots, h_n(\vec{x}, y))$ for all $j$ with $1 \le j \le n$, all $\vec{x}$ of length $k$ and all $y$. If $f_1, \dots, f_n$, $g_1, \dots, g_n$ are all primitive recursive, so are $h_1, \dots, h_n$.
:::

## 직관

원시 재귀는 $y + 1$에서의 값을 바로 앞의 값 $h(\vec{x}, y)$ 하나로 정합니다. 그런데 정의를 하다 보면 앞의 값 전체, 또는 앞의 아무 자리의 값이 필요할 때가 많습니다. 예를 들어 $h(y)$를 $y$를 $2$로 나눈 몫에서의 값으로 정하거나, 부호가 $n$인 기호열이 어떤 꼴인지를 자기 자신이 아닌 부분열(부호가 $n$보다 작다)이 어떤 꼴인지로 정하는 경우입니다.

값의 경로 $\operatorname{cv}_h(\vec{x}, y)$는 지금까지의 값 $h(\vec{x}, 0), \dots, h(\vec{x}, y - 1)$을 부호 하나에 모아 둔 것입니다. 그러면 "앞의 값 전체를 보고 다음 값을 정한다"는 정의가 "수 하나를 보고 다음 값을 정한다"는 정의가 되고, 그 수는 보통의 원시 재귀로 한 칸씩 쌓을 수 있습니다((2)의 증명의 $D$). 동시 재귀도 같은 생각입니다. 함수 여럿의 지금 값을 부호 하나에 모아 한꺼번에 한 칸씩 나아갑니다.

(2)에서 $g$가 볼 수 있는 것은 $y$보다 작은 자리의 값뿐입니다. 이 제한 때문에 $h$가 정확히 하나로 정해집니다. $h(y)$가 $h(y)$ 자신을 부르면 해가 없거나 너무 많을 수 있습니다(반례).

## 증명

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]를 "BPR", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[code-of-finite-sequence|유한열의 부호]]를 "부호", [[string-of-symbols|기호열]]을 "기호열"로 줄여 번호를 인용한다. 아래에서 $\vec{x}$는 길이 $k$인 기호열이다.

**정의에 대하여.** $\langle \vec{x}, y \rangle$마다 길이 $y$이고 $i$번째 성분이 $h(\vec{x}, i - 1)$인 기호열은 기호열의 (1)에 의해 정확히 하나이므로 $\operatorname{cv}_h$는 $(k+1)$자리 함수이다. 그 기호열을 $\sigma_y$로 쓴다($\vec{x}$는 고정한다).

**(1)** (i) $\sigma_{y+1}$의 길이는 $y + 1$이고, $1 \le i \le y$이면 $\sigma_{y+1}(i) = h(\vec{x}, i - 1) = \sigma_y(i)$, $\sigma_{y+1}(y + 1) = h(\vec{x}, y)$이다. 기호열의 (4)의 (i)에 의해 $\sigma_{y+1} = \sigma_y \frown \langle h(\vec{x}, y) \rangle$이므로 부호의 (1)에 의해
$$
\begin{aligned}
&\operatorname{cv}_h(\vec{x}, y + 1) \\
&\quad = \operatorname{code}(\sigma_y \frown \langle h(\vec{x}, y) \rangle) \\
&\quad = \operatorname{app}(\operatorname{cv}_h(\vec{x}, y), h(\vec{x}, y))
\end{aligned}
$$
이다.

(ii) 부호의 (3)의 (ii)에 의해 $\operatorname{lh}(\operatorname{code}(\sigma_y)) = y$이다. $z < y$이면 $1 \le z + 1 \le y$이므로 부호의 (3)의 (iii)에 의해 $(\operatorname{code}(\sigma_y))_{z+1} = \sigma_y(z + 1) = h(\vec{x}, z)$이고, 부호의 (2)의 (i)에 의해 $h(\vec{x}, z) = \sigma_y(z + 1) < \operatorname{code}(\sigma_y)$이다.

(iii) $(k+2)$자리 함수
$$
\begin{aligned}
\hat{h} &= \operatorname{Comp}_{k+2}\bigl(h, \operatorname{Proj}^{k+2}_1, \\
&\qquad \dots, \operatorname{Proj}^{k+2}_{k+1}\bigr), \\
G_h &= \operatorname{Comp}_{k+2}\bigl(\operatorname{app}, \operatorname{Proj}^{k+2}_{k+2}, \hat{h}\bigr)
\end{aligned}
$$
에서 $G_h(\vec{x}, y, t) = \operatorname{app}(t, h(\vec{x}, y))$이다. (i)에 의해 $\operatorname{cv}_h$는 $\operatorname{Rec}(\operatorname{Const}^k_0, G_h)$의 두 등식을 만족하므로 PRF의 (3)에 의해 $\operatorname{cv}_h = \operatorname{Rec}(\operatorname{Const}^k_0, G_h)$이다. $h$가 원시 재귀 함수이면 부호의 (4)($\operatorname{app}$), BPR의 (1)과 PRF의 (4)에 의해 이것은 원시 재귀 함수이다.

**(2)** 존재: PRF의 (3)에 의해 $(k+1)$자리 함수 $D = \operatorname{Rec}(\operatorname{Const}^k_0, G')$가 있다. 여기서 $G'$은 $G'(\vec{x}, y, t) = \operatorname{app}(t, g(\vec{x}, y, t))$인 $(k+2)$자리 함수이다. $h(\vec{x}, y) = g(\vec{x}, y, D(\vec{x}, y))$로 정한다. $y$에 대한 귀납법으로 $D(\vec{x}, y) = \operatorname{cv}_h(\vec{x}, y)$를 보인다. $y = 0$이면 둘 다 $0$이다((1)의 (i)). $D(\vec{x}, y) = \operatorname{cv}_h(\vec{x}, y)$이면 (1)의 (i)에 의해
$$
\begin{aligned}
&D(\vec{x}, y + 1) \\
&\quad = \operatorname{app}(D(\vec{x}, y), g(\vec{x}, y, D(\vec{x}, y))) \\
&\quad = \operatorname{app}(\operatorname{cv}_h(\vec{x}, y), h(\vec{x}, y)) \\
&\quad = \operatorname{cv}_h(\vec{x}, y + 1)
\end{aligned}
$$
이다. 따라서 $h(\vec{x}, y) = g(\vec{x}, y, \operatorname{cv}_h(\vec{x}, y))$이다.

유일성: $h'$도 그 등식을 만족한다고 하자. $y$에 대한 귀납법으로 $\operatorname{cv}_h(\vec{x}, y) = \operatorname{cv}_{h'}(\vec{x}, y)$를 보인다. $y = 0$이면 둘 다 $0$이다. $y$에서 같아 그 값을 $c$라 하면, (1)의 (i)와 두 함수의 등식에 의해 $\operatorname{cv}_h(\vec{x}, y + 1)$과 $\operatorname{cv}_{h'}(\vec{x}, y + 1)$은 둘 다 $\operatorname{app}(c, g(\vec{x}, y, c))$이다. 그러면 모든 $\langle \vec{x}, y \rangle$에서 $h(\vec{x}, y) = g(\vec{x}, y, \operatorname{cv}_h(\vec{x}, y)) = h'(\vec{x}, y)$이므로 PRF의 (1)에 의해 $h = h'$이다.

원시 재귀성: $g$가 원시 재귀 함수이면 $G' = \operatorname{Comp}_{k+2}(\operatorname{app}, \operatorname{Proj}^{k+2}_{k+2}, g)$는 원시 재귀 함수이고, PRF의 (4)에 의해 $D$와
$$
\begin{aligned}
h &= \operatorname{Comp}_{k+1}\bigl(g, \operatorname{Proj}^{k+1}_1, \\
&\qquad \dots, \operatorname{Proj}^{k+1}_{k+1}, D\bigr)
\end{aligned}
$$
도 원시 재귀 함수이다.

**(3)** $(k+2)$자리 함수 $g^*$를, $d(\vec{x}, y) < y$이면 $g^*(\vec{x}, y, c) = g(\vec{x}, y, (c)_{d(\vec{x}, y) + 1})$이고 $d(\vec{x}, y) \ge y$이면 $g^*(\vec{x}, y, c) = f(\vec{x})$로 정한다. (1)의 (ii)에 의해, 어떤 $(k+1)$자리 함수 $h$에서든 $d(\vec{x}, y) < y$이면 $(\operatorname{cv}_h(\vec{x}, y))_{d(\vec{x}, y) + 1} = h(\vec{x}, d(\vec{x}, y))$이다. 그래서 $(k+1)$자리 함수 $h$가 (3)의 등식을 만족하는 것은 정확히 모든 $\langle \vec{x}, y \rangle$에서 $h(\vec{x}, y) = g^*(\vec{x}, y, \operatorname{cv}_h(\vec{x}, y))$일 때이다. (2)를 $g^*$에 쓰면 그런 $h$가 정확히 하나 있다.

원시 재귀성: $d(\vec{x}, y) < y$인 $\langle \vec{x}, y, c \rangle$ 전체를 $R_1$로 두면, PRR의 (1)과 (3)($x < y$에 $\operatorname{Comp}_{k+2}(d, \operatorname{Proj}^{k+2}_1, \dots, \operatorname{Proj}^{k+2}_{k+1})$과 $\operatorname{Proj}^{k+2}_{k+1}$을 대입)에 의해 원시 재귀인 $(k+2)$자리 관계이다. $\langle \vec{x}, y, c \rangle$에서 값이 $g(\vec{x}, y, (c)_{d(\vec{x}, y)+1})$인 함수는 $g$에 사영과, 성분의 함수(부호의 (4))에 $\operatorname{Proj}^{k+2}_{k+2}$와 $\operatorname{Succ}$와 $d$를 합성한 것을 합성한 것이고, 값이 $f(\vec{x})$인 함수는 $\operatorname{Comp}_{k+2}(f, \operatorname{Proj}^{k+2}_1, \dots, \operatorname{Proj}^{k+2}_k)$이다. PRR의 (5)($m = 1$)에 의해 $g^*$는 원시 재귀 함수이고, (2)에 의해 $h$도 그렇다.

**(4)** $(k+2)$자리 함수 $\chi_S$에 (2)를 쓰면 $h(\vec{x}, y) = \chi_S(\vec{x}, y, \operatorname{cv}_h(\vec{x}, y))$인 $(k+1)$자리 함수 $h$가 정확히 하나 있다. $h$의 값은 $0$이나 $1$이므로 $h(\vec{x}, y) = 1$인 $\langle \vec{x}, y \rangle$ 전체를 $R$로 두면 $\chi_R = h$이고, $R(\vec{x}, y)$인 것은 정확히 $\chi_S(\vec{x}, y, \operatorname{cv}_{\chi_R}(\vec{x}, y)) = 1$, 곧 $S(\vec{x}, y, \operatorname{cv}_{\chi_R}(\vec{x}, y))$일 때이다. 유일성: $R'$도 그 조건을 만족하면 $\chi_{R'}(\vec{x}, y) = \chi_S(\vec{x}, y, \operatorname{cv}_{\chi_{R'}}(\vec{x}, y))$이므로 (2)의 유일성에 의해 $\chi_{R'} = h = \chi_R$이고, 따라서 $R' = \{\langle \vec{x}, y \rangle : \chi_{R'}(\vec{x}, y) = 1\} = R$이다. $S$가 원시 재귀 관계이면 $\chi_S$가 원시 재귀 함수이므로 (2)에 의해 $\chi_R = h$도 그렇다.

**(5)** 부호의 (4)에 의해 길이 $n$인 열에서 값이 그 부호인 $n$자리 함수 $c_n$이 있다($\langle u_1, \dots, u_n \rangle$에서의 값이 $\operatorname{code}(u_1, \dots, u_n)$). $1 \le i \le n$인 $i$마다 $(k+2)$자리 함수 $E_i(\vec{x}, y, t) = (t)_i$를 두고
$$
\begin{aligned}
F &= \operatorname{Comp}_k(c_n, f_1, \dots, f_n), \\
G_j &= \operatorname{Comp}_{k+2}\bigl(g_j, \operatorname{Proj}^{k+2}_1, \\
&\qquad \dots, \operatorname{Proj}^{k+2}_{k+1}, E_1, \dots, E_n\bigr), \\
G &= \operatorname{Comp}_{k+2}(c_n, G_1, \dots, G_n)
\end{aligned}
$$
로 정한다. 곧 $F(\vec{x}) = \operatorname{code}(f_1(\vec{x}), \dots, f_n(\vec{x}))$이고 $G(\vec{x}, y, t) = \operatorname{code}(G_1(\vec{x}, y, t), \dots, G_n(\vec{x}, y, t))$이다. $H = \operatorname{Rec}(F, G)$로 두고, $h_j(\vec{x}, y) = (H(\vec{x}, y))_j$로 정한다.

$H(\vec{x}, 0) = F(\vec{x})$이고 $H(\vec{x}, y + 1) = G(\vec{x}, y, H(\vec{x}, y))$이며 $F$와 $G$의 값은 모두 길이 $n$인 기호열의 부호이므로, 모든 $\langle \vec{x}, y \rangle$에서 $H(\vec{x}, y)$는 길이 $n$인 어떤 기호열 $s$의 부호이다. 부호의 (3)의 (iii)에 의해 $s(j) = (H(\vec{x}, y))_j = h_j(\vec{x}, y)$이므로
$$
\begin{aligned}
H(\vec{x}, y) &= \operatorname{code}(h_1(\vec{x}, y), \\
&\qquad \dots, h_n(\vec{x}, y))
\end{aligned}
$$
이다. 그래서 부호의 (3)의 (iii)에 의해 $h_j(\vec{x}, 0) = (F(\vec{x}))_j = f_j(\vec{x})$이고,
$$
\begin{aligned}
&h_j(\vec{x}, y + 1) \\
&\quad = (G(\vec{x}, y, H(\vec{x}, y)))_j \\
&\quad = G_j(\vec{x}, y, H(\vec{x}, y)) \\
&\quad = g_j(\vec{x}, y, h_1(\vec{x}, y), \\
&\qquad\quad \dots, h_n(\vec{x}, y))
\end{aligned}
$$
이다. 마지막 등식은 $E_i(\vec{x}, y, H(\vec{x}, y)) = h_i(\vec{x}, y)$이기 때문이다.

유일성: $h'_1, \dots, h'_n$도 그 등식을 만족하면 $y$에 대한 귀납법으로 모든 $j$에서 $h_j(\vec{x}, y) = h'_j(\vec{x}, y)$이다($y = 0$이면 둘 다 $f_j(\vec{x})$이고, $y$에서 모든 $j$가 같으면 $y + 1$에서 둘 다 같은 인자의 $g_j$ 값이다). PRF의 (1)에 의해 $h_j = h'_j$이다.

원시 재귀성: $f_j$, $g_j$가 모두 원시 재귀 함수이면 부호의 (4)와 PRF의 (4)에 의해 $c_n$, $E_i = \operatorname{Comp}_{k+2}(e, \operatorname{Proj}^{k+2}_{k+2}, \operatorname{Const}^{k+2}_i)$($e$는 성분의 $2$자리 함수), $F$, $G_j$, $G$, $H$가 차례로 원시 재귀 함수이고, $h_j = \operatorname{Comp}_{k+1}(e, H, \operatorname{Const}^{k+1}_j)$도 그렇다.
:::

## 예시와 반례

:::example[반씩 줄이는 재귀]
(3)을 $k = 0$, $f = \operatorname{Zero}$, $d(y) = \operatorname{quo}(2, y)$, $g(y, t) = t + 1$로 쓰면($\operatorname{quo}$는 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (2)의 것으로, $y$를 $2$로 나눈 몫), $1$자리 원시 재귀 함수 $h$로서, $q = \operatorname{quo}(2, y)$라 할 때 $q < y$이면 $h(y) = h(q) + 1$이고 $q \ge y$이면 $h(y) = 0$인 것이 있습니다. $r = \operatorname{rem}(2, y)$로 쓰면 그 항목의 (2)의 (i), (ii)에 의해 $y = 2q + r$이고 $r \in \{0, 1\}$입니다. 그래서 $y = 0$이면 $q = 0$이고, $y \ge 1$이면 $q = 0 < y$이거나 $q \ge 1$이어서 $q < 2q \le y$입니다. 곧 $q < y$인 것은 정확히 $y \ge 1$일 때이므로 $h(0) = 0$이고, $y = 0, 1, \dots, 8$에서 $h(y)$는 $0, 1, 2, 2, 3, 3, 3, 3, 4$입니다.

$y \ge 1$이면 $2^{h(y) - 1} \le y < 2^{h(y)}$이므로 $h(y)$는 $y$를 이진법으로 쓴 자릿수입니다. [[strong-induction|강한 귀납법]]으로 보입니다. $y = 1$이면 $q = 0$이고 $h(1) = h(0) + 1 = 1$이므로 $2^0 \le 1 < 2^1$입니다. $y \ge 2$이면 $y = 2q + r \le 2q + 1$에서 $q \ge 1$이고 $q < y$이므로 귀납 가정에 의해 $2^{h(q) - 1} \le q < 2^{h(q)}$입니다. 앞의 것에서 $2^{h(q)} \le 2q \le y$이고, 뒤의 것에서 $q + 1 \le 2^{h(q)}$이므로 $y \le 2q + 1 < 2q + 2 \le 2^{h(q) + 1}$입니다. $h(y) = h(q) + 1$이므로 이것이 $y$에 대한 부등식입니다.
:::

:::example[피보나치 수의 동시 재귀]
(5)를 $k = 0$, $n = 2$, $f_1 = \operatorname{Zero}$, $f_2 = \operatorname{Const}^0_1$, $g_1(y, u, v) = v$, $g_2(y, u, v) = u + v$로 쓰면 $1$자리 원시 재귀 함수 $h_1$, $h_2$로서
$$
\begin{aligned}
h_1(0) &= 0, \\
h_2(0) &= 1, \\
h_1(y + 1) &= h_2(y), \\
h_2(y + 1) &= h_1(y) + h_2(y)
\end{aligned}
$$
인 것이 있습니다. [[fibonacci-numbers|피보나치 수]] $F_y$에 대해 $y$에 대한 귀납법으로 $h_1(y) = F_y$, $h_2(y) = F_{y+1}$입니다($y = 0$이면 $0$, $1$이고, $y$에서 맞으면 $h_1(y + 1) = F_{y+1}$, $h_2(y + 1) = F_y + F_{y+1} = F_{y+2}$입니다). 그래서 $y = 0, 1, \dots, 7$에서 $h_1(y)$는 $0, 1, 1, 2, 3, 5, 8, 13$이고, 값이 $F_y$인 $1$자리 함수는 원시 재귀 함수입니다. 한 함수만으로는 $F_{y+2}$가 앞의 두 값을 부르므로 보통의 원시 재귀의 꼴이 아니지만, 두 값을 짝으로 묶으면 한 칸씩 나아가는 재귀가 됩니다.
:::

:::counterexample[자기 자신의 값을 부르는 식]
(2)에서 $g$는 $\operatorname{cv}_h(\vec{x}, y)$, 곧 $y$보다 작은 자리의 값만 봅니다. 이 제한을 풀어 $h(y)$를 $h(y)$ 자신으로 정하게 하면 해가 정확히 하나라는 것이 깨질 수 있습니다. $h(y) = h(y) + 1$을 모든 $y$에서 만족하는 $1$자리 함수는 없고, $h(y) = h(y)$는 모든 $1$자리 함수가 만족합니다($h(y) = 0 \cdot h(y)$처럼 해가 하나뿐인 식도 있습니다). (3)에서 조건 $d(\vec{x}, y) < y$를 두는 것도 같은 까닭입니다. $d(y) = y$인 $y$에서 첫 줄을 쓰게 하면 $h(y) = g(y, h(y))$가 되어 $g$에 따라 같은 일이 일어날 수 있습니다.
:::

## 확인 질문

:::check[$\operatorname{cv}_{\operatorname{Succ}}(2)$는?]
$k = 0$이고 $\operatorname{cv}_{\operatorname{Succ}}(2) = \operatorname{code}(\langle 1, 2 \rangle)$입니다. (1)의 (i)로 계산하면 $\operatorname{cv}_{\operatorname{Succ}}(1) = \operatorname{app}(0, 1) = \operatorname{pair}(0, 1) + 1 = 3$이고 $\operatorname{cv}_{\operatorname{Succ}}(2) = \operatorname{app}(3, 2) = \operatorname{pair}(3, 2) + 1 = 2^3 \cdot 5 = 40$입니다($\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것). (1)의 (ii)대로 $\operatorname{lh}(40) = 2$, $(40)_1 = 1$, $(40)_2 = 2$입니다.
:::

:::check[$n = 1$인 동시 재귀는?]
(5)에서 $n = 1$이면 등식은 $h_1(\vec{x}, 0) = f_1(\vec{x})$, $h_1(\vec{x}, y + 1) = g_1(\vec{x}, y, h_1(\vec{x}, y))$이고 $g_1$은 $(k+2)$자리 함수입니다. 이것은 원시 재귀의 두 등식이므로 [[primitive-recursive-function|원시 재귀 함수]]의 (3)에 의해 $h_1 = \operatorname{Rec}(f_1, g_1)$입니다. 동시 재귀는 원시 재귀를 함수 여럿으로 넓힌 것입니다.
:::
