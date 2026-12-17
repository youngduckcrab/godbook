---
title: 유한열의 부호
title_en: Code of a Finite Sequence
aliases: [수열의 부호, 열의 부호, 부호화, 길이 함수, 성분 함수, 끝에 붙이기, 이어 붙이기의 부호, sequence coding, code of a sequence, length, element, append, concatenation]
kind: definition
field: logic-foundations
msc: ["03D20"]
level: undergrad
summary: 0 이상인 정수 위의 기호열 s 에 수 code(s) 를, 빈 열은 0, 끝에 a 를 붙인 열은 pair(code(s), a) + 1 로 대응시킨다. 이 부호는 기호열 전체에서 0 이상인 정수 전체로의 전단사이고, 부호에서 길이, i번째 성분, 끝에 붙이기, 이어 붙이기를 계산하는 함수가 모두 원시 재귀이며, 성분과 부분열의 부호는 전체 부호보다 크지 않다.
requires: [string-of-symbols, pairing-on-nonnegative-integers, primitive-recursive-function, basic-primitive-recursive-functions, primitive-recursive-relation, bounded-minimization, primitive-recursive-function-examples, injective-surjective-bijective, function, prime-number, well-ordering-principle, mathematical-induction, strong-induction]
sources:
  - ref: open-logic-project-text
    loc: "Sequences 절, 부호의 정의와 길이·추가·성분·이어 붙이기의 Proposition, 상한 sequenceBound 와 Problem, content/computability/recursive-functions/sequences.tex:12–200"
    checked: original
    note: "출처는 유한열 ⟨a_0, …, a_k⟩ 를 소수 거듭제곱의 곱 p_0^{a_0+1}⋯p_k^{a_k+1} 로 부호화하고 빈 열을 0 으로 둔다(15–25행). 출처는 0 과 1 을 둘 다 빈 열의 부호로 쓸 수 있다고 하며(24–25행), 길이 함수도 s = 0, 1 에서 0 을 낸다(63–67행). 이 항목은 소수 대신 pairing-on-nonnegative-integers 의 짝으로 부호화하므로 산술의 기본정리를 쓰지 않고, 부호가 기호열 전체에서 0 이상인 정수 전체로의 전단사이다((1)). 출처는 성분을 0 부터 번호 매기고(109–117행) 이 항목은 1 부터 매긴다. 길이를 넘는 자리의 성분을 0 으로 두는 것은 출처의 element 와 같다(90–93행). 출처는 지수에 1 을 더하는 까닭을 ⟨2, 7, 3⟩ 과 ⟨2, 7, 3, 0, 0⟩ 의 부호가 달라야 하기 때문이라고 적는다(22–24행). 반례 '$+1$을 빼면'은 짝에 1 을 더하는 것에 대해 같은 발상이다. 이어 붙이기의 부호를 끝에 붙이기의 원시 재귀로 정하는 conc((3)의 (iv)) 는 출처의 hconcat(130–139행)과 같은 방법이다. (2)의 (iv)의 rep 는 출처의 sequenceBound(x, k) = p_{k−1}^{k(x+1)}(144–154행)이 하는 일, 곧 길이와 가장 큰 성분으로 부호를 위에서 누르는 일을 한다. 출처는 부호가 단사라는 것, 성분, 상한이 맞다는 것을 소수 분해에 기대어 몇 문장으로 설명하고(27–36, 97–99, 145–154행), 이어 붙이기는 hconcat 의 재귀를 적을 뿐 그 값이 맞다는 것을 따로 보이지 않는다(124–139행). 이 항목은 부호의 정의에서 길이에 대한 귀납법으로 증명했다. 출처의 Problem 은 sconcat, tail, subseq 를 원시 재귀로 정의하라는 것이다(170–200행)."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 부호의 계산과 출처 위치를 원문으로 확인"
updated: 2026-12-17
---

:::statement
기호열, $X^*$, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, $\langle \dots \rangle$, 이어 붙이기 $\frown$, 제한 $s|_k$는 [[string-of-symbols|기호열]]의 것이다. $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이고, $k$자리 함수·관계, 원시 재귀 함수·관계, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Proj}^k_i$, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$, 유계 한정, $\mu z \le y\, [\dots]$, 거듭 적용 $\operatorname{It}_f$는 [[primitive-recursive-function|원시 재귀 함수]], [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]], [[primitive-recursive-relation|원시 재귀 관계]], [[bounded-minimization|유계 최소화]], [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 것이다. 아래에서 기호열은 $\mathbb{Z}_{\ge 0}$ 위의 기호열이고, $a, b, i, j, \ell, m, n \in \mathbb{Z}_{\ge 0}$이다.

**부호.** 기호열의 (7)(기호열에 대한 재귀)에 의해
$$
\begin{gathered}
\operatorname{code}(\varepsilon) = 0, \\
\operatorname{code}(s \frown \langle a \rangle) = \operatorname{pair}(\operatorname{code}(s), a) + 1
\end{gathered}
$$
인 함수 $\operatorname{code} : (\mathbb{Z}_{\ge 0})^* \to \mathbb{Z}_{\ge 0}$이 정확히 하나 있다. $\operatorname{code}(s)$를 기호열 $s$의 **부호**(code)라 한다. 짝의 정의에 의해 $\operatorname{code}(s \frown \langle a \rangle) = \pi(\operatorname{code}(s) + 1, a + 1)$이다. $k \ge 1$이면 $\operatorname{code}(\langle x_1, \dots, x_k \rangle)$를 $\operatorname{code}(x_1, \dots, x_k)$로도 쓴다.

**부호에 대한 연산.** 다음과 같이 정한다.
- $\operatorname{app}(m, a) = \operatorname{pair}(m, a) + 1$, $\operatorname{init}(m) = \operatorname{left}(m \mathbin{\dot{-}} 1)$, $\operatorname{last}(m) = \operatorname{right}(m \mathbin{\dot{-}} 1)$.
- $\operatorname{lh}(m) = \mu k \le m\, [\operatorname{It}_{\operatorname{init}}(m, k) = 0]$.
- $1 \le i \le \operatorname{lh}(m)$이면 $(m)_i = \operatorname{last}(\operatorname{It}_{\operatorname{init}}(m, \operatorname{lh}(m) \mathbin{\dot{-}} i))$이고, 아니면 $(m)_i = 0$이다.
- $C = \operatorname{Rec}(\operatorname{Proj}^2_1, g)$이다. 여기서 $g$는 $g(m, n, j, t) = \operatorname{app}(t, (n)_{j+1})$인 $4$자리 함수이다. 곧 $C(m, n, 0) = m$, $C(m, n, j + 1) = \operatorname{app}(C(m, n, j), (n)_{j+1})$이다. $\operatorname{conc}(m, n) = C(m, n, \operatorname{lh}(n))$이다.
- $\rho = \operatorname{Comp}_3(\operatorname{app}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_1)$로 두고 $\operatorname{rep} = \operatorname{Rec}(\operatorname{Const}^1_0, \rho)$이다. 곧 $\operatorname{rep}(b, 0) = 0$, $\operatorname{rep}(b, \ell + 1) = \operatorname{app}(\operatorname{rep}(b, \ell), b)$이다.

$\operatorname{lh}(m)$을 $m$의 **길이**, $(m)_i$를 $m$의 **$i$번째 성분**이라 한다.

다음이 성립한다. 아래에서 $s, t, u, v, w$는 기호열이다.

1. (전단사) $\operatorname{code}$는 $(\mathbb{Z}_{\ge 0})^*$에서 $\mathbb{Z}_{\ge 0}$으로의 전단사이고, $\operatorname{code}(s) = 0$인 것은 정확히 $s = \varepsilon$일 때이다. 또 $u = s \frown \langle a \rangle$이면
   $$
   \begin{gathered}
   \operatorname{app}(\operatorname{code}(s), a) = \operatorname{code}(u), \\
   \operatorname{init}(\operatorname{code}(u)) = \operatorname{code}(s), \\
   \operatorname{last}(\operatorname{code}(u)) = a
   \end{gathered}
   $$
   이고, $\operatorname{init}(0) = \operatorname{last}(0) = 0$이다.
2. (크기)
   - (i) $\operatorname{code}(s) < \operatorname{code}(s \frown \langle a \rangle)$이고 $a < \operatorname{code}(s \frown \langle a \rangle)$이다. 따라서 $\operatorname{len}(s) \le \operatorname{code}(s)$이고, $1 \le i \le \operatorname{len}(s)$인 모든 $i$에서 $s(i) < \operatorname{code}(s)$이다.
   - (ii) (부분열) $\operatorname{code}(v) \le \operatorname{code}(u \frown v \frown w)$이고, $u \frown w \ne \varepsilon$이면 $\operatorname{code}(v) < \operatorname{code}(u \frown v \frown w)$이다. 특히 $0 \le k \le \operatorname{len}(s)$이면 $\operatorname{code}(s|_k) \le \operatorname{code}(s)$이다.
   - (iii) (성분마다 비교) $\operatorname{len}(s) = \operatorname{len}(t)$이고 $1 \le i \le \operatorname{len}(s)$인 모든 $i$에서 $s(i) \le t(i)$이면 $\operatorname{code}(s) \le \operatorname{code}(t)$이다.
   - (iv) (상한) $\operatorname{rep}(b, \ell)$은 길이 $\ell$이고 성분이 모두 $b$인 기호열의 부호이다. $\operatorname{len}(s) \le \ell$이고 $s$의 성분이 모두 $b$ 이하이면 $\operatorname{code}(s) \le \operatorname{rep}(b, \ell)$이다.
3. (연산의 값) $m = \operatorname{code}(s)$, $n = \operatorname{len}(s)$라 하자.
   - (i) $0 \le j \le n$이면 $\operatorname{It}_{\operatorname{init}}(m, j) = \operatorname{code}(s|_{n-j})$이고, $j \ge n$이면 $\operatorname{It}_{\operatorname{init}}(m, j) = 0$이다.
   - (ii) $\operatorname{lh}(m) = n$이다.
   - (iii) $1 \le i \le n$이면 $(m)_i = s(i)$이고, $i = 0$이거나 $i > n$이면 $(m)_i = 0$이다.
   - (iv) $\operatorname{conc}(\operatorname{code}(s), \operatorname{code}(t)) = \operatorname{code}(s \frown t)$이다.
4. (원시 재귀성) $\operatorname{app}$, $\operatorname{conc}$, $\operatorname{rep}$은 $2$자리 원시 재귀 함수이고, $\operatorname{init}$, $\operatorname{last}$, $\operatorname{lh}$는 $1$자리 원시 재귀 함수이며, $\langle m, i \rangle$에서 값이 $(m)_i$인 $2$자리 함수는 원시 재귀 함수이다. $k \ge 0$마다 길이 $k$인 $\vec{x}$에서 값이 $\operatorname{code}(\vec{x})$인 $k$자리 함수는 원시 재귀 함수이다($k = 0$이면 $\operatorname{Zero}$이다).
5. (위치에 대한 유계 한정) $S$가 원시 재귀인 $(k+2)$자리 관계이면, 길이 $k$인 $\vec{x}$와 $m$에 대한 다음 두 관계는 원시 재귀인 $(k+1)$자리 관계이다.
   - (i) $1 \le i \le \operatorname{lh}(m)$인 모든 $i$에서 $S(\vec{x}, m, i)$인 $\langle \vec{x}, m \rangle$ 전체.
   - (ii) $1 \le i \le \operatorname{lh}(m)$인 어떤 $i$에서 $S(\vec{x}, m, i)$인 $\langle \vec{x}, m \rangle$ 전체.
:::

:::english
Strings, $X^*$, the length $\operatorname{len}$, the empty string $\varepsilon$, $\langle \dots \rangle$, concatenation $\frown$ and the restriction $s|_k$ are as in "string of symbols". $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$ are as in "pairing on the nonnegative integers", and $k$-place functions and relations, primitive recursive functions and relations, $\operatorname{Comp}_n$, $\operatorname{Rec}$, $\operatorname{Proj}^k_i$, $\operatorname{Const}^n_c$, $\mathbin{\dot{-}}$, bounded quantifiers, $\mu z \le y\, [\dots]$ and the iterate $\operatorname{It}_f$ are as in "primitive recursive function", "addition, multiplication, powers and truncated subtraction are primitive recursive", "primitive recursive relation", "bounded minimization" and "examples of primitive recursive functions". Below, strings are strings over $\mathbb{Z}_{\ge 0}$, and $a, b, i, j, \ell, m, n \in \mathbb{Z}_{\ge 0}$.

**Code.** By (7) of "string of symbols" (recursion on strings) there is exactly one function $\operatorname{code} : (\mathbb{Z}_{\ge 0})^* \to \mathbb{Z}_{\ge 0}$ with $\operatorname{code}(\varepsilon) = 0$ and $\operatorname{code}(s \frown \langle a \rangle) = \operatorname{pair}(\operatorname{code}(s), a) + 1$. $\operatorname{code}(s)$ is called the **code** of the string $s$. By the definition of the pair, $\operatorname{code}(s \frown \langle a \rangle) = \pi(\operatorname{code}(s) + 1, a + 1)$. For $k \ge 1$ we also write $\operatorname{code}(x_1, \dots, x_k)$ for $\operatorname{code}(\langle x_1, \dots, x_k \rangle)$.

**Operations on codes.** We set:
- $\operatorname{app}(m, a) = \operatorname{pair}(m, a) + 1$, $\operatorname{init}(m) = \operatorname{left}(m \mathbin{\dot{-}} 1)$, $\operatorname{last}(m) = \operatorname{right}(m \mathbin{\dot{-}} 1)$.
- $\operatorname{lh}(m) = \mu k \le m\, [\operatorname{It}_{\operatorname{init}}(m, k) = 0]$.
- $(m)_i = \operatorname{last}(\operatorname{It}_{\operatorname{init}}(m, \operatorname{lh}(m) \mathbin{\dot{-}} i))$ if $1 \le i \le \operatorname{lh}(m)$, and $(m)_i = 0$ otherwise.
- $C = \operatorname{Rec}(\operatorname{Proj}^2_1, g)$, where $g$ is the $4$-place function with $g(m, n, j, t) = \operatorname{app}(t, (n)_{j+1})$; that is, $C(m, n, 0) = m$ and $C(m, n, j + 1) = \operatorname{app}(C(m, n, j), (n)_{j+1})$. We set $\operatorname{conc}(m, n) = C(m, n, \operatorname{lh}(n))$.
- With $\rho = \operatorname{Comp}_3(\operatorname{app}, \operatorname{Proj}^3_3, \operatorname{Proj}^3_1)$, $\operatorname{rep} = \operatorname{Rec}(\operatorname{Const}^1_0, \rho)$; that is, $\operatorname{rep}(b, 0) = 0$ and $\operatorname{rep}(b, \ell + 1) = \operatorname{app}(\operatorname{rep}(b, \ell), b)$.

$\operatorname{lh}(m)$ is called the **length** of $m$, and $(m)_i$ the **$i$th component** of $m$.

The following hold. Below, $s, t, u, v, w$ are strings.

1. (Bijection) $\operatorname{code}$ is a bijection from $(\mathbb{Z}_{\ge 0})^*$ to $\mathbb{Z}_{\ge 0}$, and $\operatorname{code}(s) = 0$ exactly when $s = \varepsilon$. Moreover $\operatorname{app}(\operatorname{code}(s), a) = \operatorname{code}(s \frown \langle a \rangle)$, $\operatorname{init}(\operatorname{code}(s \frown \langle a \rangle)) = \operatorname{code}(s)$, $\operatorname{last}(\operatorname{code}(s \frown \langle a \rangle)) = a$, and $\operatorname{init}(0) = \operatorname{last}(0) = 0$.
2. (Size)
   - (i) $\operatorname{code}(s) < \operatorname{code}(s \frown \langle a \rangle)$ and $a < \operatorname{code}(s \frown \langle a \rangle)$. Hence $\operatorname{len}(s) \le \operatorname{code}(s)$, and $s(i) < \operatorname{code}(s)$ for every $i$ with $1 \le i \le \operatorname{len}(s)$.
   - (ii) (Substrings) $\operatorname{code}(v) \le \operatorname{code}(u \frown v \frown w)$, and if $u \frown w \ne \varepsilon$ then $\operatorname{code}(v) < \operatorname{code}(u \frown v \frown w)$. In particular $\operatorname{code}(s|_k) \le \operatorname{code}(s)$ for $0 \le k \le \operatorname{len}(s)$.
   - (iii) (Entrywise comparison) If $\operatorname{len}(s) = \operatorname{len}(t)$ and $s(i) \le t(i)$ for every $i$ with $1 \le i \le \operatorname{len}(s)$, then $\operatorname{code}(s) \le \operatorname{code}(t)$.
   - (iv) (Bound) $\operatorname{rep}(b, \ell)$ is the code of the string of length $\ell$ all of whose entries are $b$. If $\operatorname{len}(s) \le \ell$ and all entries of $s$ are at most $b$, then $\operatorname{code}(s) \le \operatorname{rep}(b, \ell)$.
3. (Values of the operations) Let $m = \operatorname{code}(s)$ and $n = \operatorname{len}(s)$.
   - (i) If $0 \le j \le n$ then $\operatorname{It}_{\operatorname{init}}(m, j) = \operatorname{code}(s|_{n-j})$, and if $j \ge n$ then $\operatorname{It}_{\operatorname{init}}(m, j) = 0$.
   - (ii) $\operatorname{lh}(m) = n$.
   - (iii) If $1 \le i \le n$ then $(m)_i = s(i)$, and if $i = 0$ or $i > n$ then $(m)_i = 0$.
   - (iv) $\operatorname{conc}(\operatorname{code}(s), \operatorname{code}(t)) = \operatorname{code}(s \frown t)$.
4. (Primitive recursiveness) $\operatorname{app}$, $\operatorname{conc}$, $\operatorname{rep}$ are $2$-place primitive recursive functions, $\operatorname{init}$, $\operatorname{last}$, $\operatorname{lh}$ are $1$-place primitive recursive functions, and the $2$-place function with value $(m)_i$ at $\langle m, i \rangle$ is primitive recursive. For each $k \ge 0$ the $k$-place function with value $\operatorname{code}(\vec{x})$ at $\vec{x}$ of length $k$ is primitive recursive (for $k = 0$ it is $\operatorname{Zero}$).
5. (Bounded quantification over positions) If $S$ is a primitive recursive $(k+2)$-place relation, then the following two relations on $\vec{x}$ of length $k$ and $m$ are primitive recursive $(k+1)$-place relations.
   - (i) The set of $\langle \vec{x}, m \rangle$ such that $S(\vec{x}, m, i)$ for every $i$ with $1 \le i \le \operatorname{lh}(m)$.
   - (ii) The set of $\langle \vec{x}, m \rangle$ such that $S(\vec{x}, m, i)$ for some $i$ with $1 \le i \le \operatorname{lh}(m)$.
:::

## 직관

부호는 기호열을 끝에서부터 한 칸씩 짝으로 접어 넣는 방법입니다. $\langle a_1, a_2, a_3 \rangle$의 부호는 $\operatorname{pair}(\operatorname{pair}(\operatorname{pair}(0, a_1) + 1, a_2) + 1, a_3) + 1$이고, 거꾸로 부호 $m \ge 1$에서 $1$을 빼고 짝을 풀면 마지막 성분과 앞부분의 부호가 나옵니다. 이것을 $0$이 될 때까지 되풀이한 횟수가 길이이고, 뒤에서부터 $\operatorname{lh}(m) - i$번 풀고 마지막 성분을 읽은 것이 $i$번째 성분입니다.

짝에 $1$을 더하는 데에는 두 가지 쓸모가 있습니다. 하나는 빈 열의 부호 $0$과 $\langle 0 \rangle$의 부호를 가르는 것이고(반례), 다른 하나는 열이 길어질 때마다 부호가 엄밀히 커지게 하는 것입니다((2)의 (i)). 뒤의 것 덕분에 성분과 길이와 부분열의 부호가 모두 전체 부호 이하가 되고, 그래서 "부호가 $m$인 열의 성분 가운데 ~인 것이 있다" 같은 물음을 $m$ 이하만 뒤지는 유계 탐색으로 물을 수 있습니다. (5)가 그것을 한 번에 말합니다.

## 성질의 증명

:::proof
[[primitive-recursive-function|원시 재귀 함수]]를 "PRF", [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]를 "BPR", [[primitive-recursive-relation|원시 재귀 관계]]를 "PRR", [[bounded-minimization|유계 최소화]]를 "BM", [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]를 "짝", [[string-of-symbols|기호열]]을 "기호열"로 줄여 번호를 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z7), (L1), (L2)로 다룬다.

**정의에 대하여.** 기호열의 (7)을 $Y = \mathbb{Z}_{\ge 0}$, $e = 0$, $G(t, a) = \operatorname{pair}(t, a) + 1$로 쓰면 $\operatorname{code}$가 정확히 하나 있다. $\operatorname{pair}(t, a) = \pi(t + 1, a + 1) - 1$이므로 $\operatorname{code}(s \frown \langle a \rangle) = \pi(\operatorname{code}(s) + 1, a + 1)$이다. $C$와 $\operatorname{rep}$은 PRF의 (3)에 의해 하나씩 있고 두 등식을 만족한다. $C$의 $g$는 아래 (4)의 증명에서 원시 재귀 함수로 쓴다.

**(1)** $\operatorname{app}(\operatorname{code}(s), a) = \operatorname{pair}(\operatorname{code}(s), a) + 1 = \operatorname{code}(s \frown \langle a \rangle)$는 정의이다. $\operatorname{code}(s \frown \langle a \rangle) \mathbin{\dot{-}} 1 = \operatorname{pair}(\operatorname{code}(s), a)$이므로(BPR의 (5)) 짝의 (2)에 의해 $\operatorname{init}(\operatorname{code}(s \frown \langle a \rangle)) = \operatorname{code}(s)$이고 $\operatorname{last}(\operatorname{code}(s \frown \langle a \rangle)) = a$이다. $0 \mathbin{\dot{-}} 1 = 0$이므로 짝의 (3)의 (iii)에 의해 $\operatorname{init}(0) = \operatorname{left}(0) = 0$, $\operatorname{last}(0) = 0$이다.

$\operatorname{code}(\varepsilon) = 0$이다. $s \ne \varepsilon$이면 기호열의 (1)에 의해 $\operatorname{len}(s) \ge 1$이고, 기호열의 (4)의 (i)에 의해 $s = s' \frown \langle a \rangle$로 쓰이므로 $\operatorname{code}(s) = \operatorname{pair}(\operatorname{code}(s'), a) + 1 \ge 1$이다. 그래서 $\operatorname{code}(s) = 0$인 것은 정확히 $s = \varepsilon$일 때이다.

단사: $n \ge 0$에 대한 명제 "길이 $n$인 모든 $s$와 모든 $t$에서 $\operatorname{code}(s) = \operatorname{code}(t)$이면 $s = t$이다"를 귀납법으로 보인다. $n = 0$이면 $s = \varepsilon$이고 $\operatorname{code}(t) = 0$이므로 방금 본 것에 의해 $t = \varepsilon$이다. 길이 $n + 1$인 $s = s' \frown \langle a \rangle$에서 $\operatorname{code}(t) = \operatorname{code}(s) \ge 1$이면 $t \ne \varepsilon$이므로 $t = t' \frown \langle b \rangle$이고, $\operatorname{pair}(\operatorname{code}(s'), a) = \operatorname{pair}(\operatorname{code}(t'), b)$이다. 짝의 (2)에 의해 $\operatorname{code}(s') = \operatorname{code}(t')$, $a = b$이고, $\operatorname{len}(s') = n$이므로 귀납 가정에 의해 $s' = t'$, 따라서 $s = t$이다.

전사: [[strong-induction|강한 귀납법]]으로 모든 $m \ge 0$이 어떤 기호열의 부호임을 보인다. $m = 0$은 $\varepsilon$의 부호이다. $m \ge 1$이고 $m$보다 작은 수가 모두 부호라 하자. $c = \operatorname{left}(m - 1)$, $a = \operatorname{right}(m - 1)$로 두면 짝의 (3)의 (i)에 의해 $c \le m - 1 < m$이므로 $c = \operatorname{code}(s)$인 $s$가 있고, 짝의 (2)에 의해 $\operatorname{code}(s \frown \langle a \rangle) = \operatorname{pair}(c, a) + 1 = (m - 1) + 1 = m$이다.

**(2)** (i) 짝의 (3)의 (i)에 의해 $\operatorname{code}(s) \le \operatorname{pair}(\operatorname{code}(s), a) < \operatorname{pair}(\operatorname{code}(s), a) + 1$이고 $a$도 같다. 둘째 문장: 길이에 대한 귀납법으로 $\operatorname{len}(s) \le \operatorname{code}(s)$이다($\varepsilon$에서 $0 \le 0$이고, $\operatorname{len}(s) \le \operatorname{code}(s)$이면 $\operatorname{len}(s \frown \langle a \rangle) = \operatorname{len}(s) + 1 \le \operatorname{code}(s) + 1 \le \operatorname{code}(s \frown \langle a \rangle)$이다). 성분: $1 \le i \le n = \operatorname{len}(s)$이면 기호열의 (4)의 (i)를 $s|_i$에 쓰면 $s|_i = s|_{i-1} \frown \langle s(i) \rangle$이고 $s = s|_i \frown u$인 $u$가 있다(기호열의 (5)의 (i)). 첫 문장에 의해 $s(i) < \operatorname{code}(s|_i)$이고, 아래 (ii)에 의해 $\operatorname{code}(s|_i) \le \operatorname{code}(s)$이다.

(ii) 먼저 두 사실을 보인다.
- (가) $\operatorname{code}(v) \le \operatorname{code}(v \frown w)$이고 $w \ne \varepsilon$이면 $<$이다. $w$의 길이에 대한 귀납법: $w = \varepsilon$이면 등식이고, $w = w' \frown \langle a \rangle$이면 (i)에 의해 $\operatorname{code}(v) \le \operatorname{code}(v \frown w') < \operatorname{code}(v \frown w' \frown \langle a \rangle)$이다.
- (나) $\operatorname{code}(t) < \operatorname{code}(\langle a \rangle \frown t)$이다. $t$의 길이에 대한 귀납법: $t = \varepsilon$이면 $0 < \operatorname{code}(\langle a \rangle)$이다((1)). $t = t' \frown \langle b \rangle$이고 $\operatorname{code}(t') < \operatorname{code}(\langle a \rangle \frown t')$이면, 짝의 (3)의 (ii)에 의해
  $$
  \begin{aligned}
  &\operatorname{code}(t) \\
  &\; = \operatorname{pair}(\operatorname{code}(t'), b) + 1 \\
  &\; < \operatorname{pair}(\operatorname{code}(\langle a \rangle \frown t'), b) + 1 \\
  &\; = \operatorname{code}(\langle a \rangle \frown t)
  \end{aligned}
  $$
  이다.

(나)에서 $u$의 길이에 대한 귀납법으로 $\operatorname{code}(t) \le \operatorname{code}(u \frown t)$이고 $u \ne \varepsilon$이면 $<$이다($u = \langle a \rangle \frown u''$로 쓰면(기호열의 (4)의 (ii)) $\operatorname{code}(t) \le \operatorname{code}(u'' \frown t) < \operatorname{code}(\langle a \rangle \frown u'' \frown t)$이다). 이것을 $t = v \frown w$에 쓰고 (가)와 이으면 $\operatorname{code}(v) \le \operatorname{code}(v \frown w) \le \operatorname{code}(u \frown v \frown w)$이고, $u \frown w \ne \varepsilon$이면 기호열의 (3)의 (ii)에 의해 $u \ne \varepsilon$이거나 $w \ne \varepsilon$이므로 둘 가운데 하나가 $<$이다. 마지막 문장은 기호열의 (5)의 (i)에 의해 $s = s|_k \frown u$인 $u$가 있으므로 $u$, $v$, $w$를 $\varepsilon$, $s|_k$, $u$로 둔 경우이다.

(iii) 길이에 대한 귀납법: 길이 $0$이면 둘 다 $\varepsilon$이다. 길이 $n + 1$이면 $s = s' \frown \langle a \rangle$, $t = t' \frown \langle b \rangle$이고 $s'$, $t'$은 길이 $n$에서 성분마다 $s'(i) = s(i) \le t(i) = t'(i)$이며 $a = s(n + 1) \le t(n + 1) = b$이다. 귀납 가정과 짝의 (3)의 (ii)에 의해 $\operatorname{pair}(\operatorname{code}(s'), a) \le \operatorname{pair}(\operatorname{code}(t'), b)$이다.

(iv) 길이 $\ell$이고 성분이 모두 $b$인 기호열을 $r_\ell$로 쓰면 $r_0 = \varepsilon$, $r_{\ell+1} = r_\ell \frown \langle b \rangle$이다(기호열의 (1)). $\ell$에 대한 귀납법으로 $\operatorname{rep}(b, \ell) = \operatorname{code}(r_\ell)$이다(정의와 (1)). $\operatorname{len}(s) = n \le \ell$이고 성분이 모두 $b$ 이하이면 (iii)에 의해 $\operatorname{code}(s) \le \operatorname{code}(r_n)$이고, $r_n$은 $r_\ell$의 제한 $r_\ell|_n$이므로(기호열의 (1)) (ii)의 마지막 문장에 의해 $\operatorname{code}(r_n) \le \operatorname{code}(r_\ell)$이다.

**(3)** (i) $j$에 대한 귀납법. $j = 0$이면 $\operatorname{It}_{\operatorname{init}}(m, 0) = m$이고 $s|_n = s$이다. $j < n$에서 성립하면 $n - j \ge 1$이고, 기호열의 (4)의 (i)를 $s|_{n-j}$에 쓰면 $s|_{n-j} = s|_{n-j-1} \frown \langle s(n - j) \rangle$이므로 (1)에 의해
$$
\begin{aligned}
\operatorname{It}_{\operatorname{init}}(m, j + 1) &= \operatorname{init}(\operatorname{code}(s|_{n-j})) \\
&= \operatorname{code}(s|_{n-(j+1)})
\end{aligned}
$$
이다. 특히 $\operatorname{It}_{\operatorname{init}}(m, n) = \operatorname{code}(s|_0) = \operatorname{code}(\varepsilon) = 0$이고, $\operatorname{init}(0) = 0$이므로 $j \ge n$에서 $j$에 대한 귀납법으로 값은 늘 $0$이다.

(ii) (i)에 의해 $k = n$에서 $\operatorname{It}_{\operatorname{init}}(m, k) = 0$이고, $k < n$이면 $s|_{n-k}$의 길이가 $n - k \ge 1$이므로 (1)에 의해 $\operatorname{It}_{\operatorname{init}}(m, k) = \operatorname{code}(s|_{n-k}) \ne 0$이다. (2)의 (i)에 의해 $n \le m < m + 1$이므로 BM의 (1)에 의해 $\mu k \le m\, [\operatorname{It}_{\operatorname{init}}(m, k) = 0] = n$이다.

(iii) $1 \le i \le n$이면 (ii)와 (i)에 의해 $\operatorname{It}_{\operatorname{init}}(m, n \mathbin{\dot{-}} i) = \operatorname{code}(s|_i)$이고, $s|_i = s|_{i-1} \frown \langle s(i) \rangle$이므로 (1)에 의해 $(m)_i = \operatorname{last}(\operatorname{code}(s|_i)) = s(i)$이다. 나머지는 정의이다.

(iv) $\ell = \operatorname{len}(t)$라 하자. $0 \le j \le \ell$에 대한 귀납법으로 $C(\operatorname{code}(s), \operatorname{code}(t), j) = \operatorname{code}(s \frown t|_j)$이다. $j = 0$이면 $t|_0 = \varepsilon$이다. $j < \ell$이면 (iii)에 의해 $(\operatorname{code}(t))_{j+1} = t(j + 1)$이고 $t|_{j+1} = t|_j \frown \langle t(j + 1) \rangle$이므로 (1)과 기호열의 (3)의 (iii)에 의해
$$
\begin{aligned}
&C(\operatorname{code}(s), \operatorname{code}(t), j + 1) \\
&\quad = \operatorname{app}(\operatorname{code}(s \frown t|_j), t(j + 1)) \\
&\quad = \operatorname{code}(s \frown t|_{j+1})
\end{aligned}
$$
이다. (ii)에 의해 $\operatorname{lh}(\operatorname{code}(t)) = \ell$이고 $t|_\ell = t$이다.

**(4)** 짝의 (4)와 PRF의 (4)에 의해 $\operatorname{app} = \operatorname{Comp}_2(\operatorname{Succ}, \operatorname{pair})$이고, $\operatorname{init}$, $\operatorname{last}$는 $\operatorname{left}$, $\operatorname{right}$에 $m \mathbin{\dot{-}} 1$(BPR의 (5)와 $\operatorname{Const}^1_1$)을 합성한 것이므로 원시 재귀 함수이다. [[primitive-recursive-function-examples|원시 재귀 함수의 예]]의 (4)에 의해 $\operatorname{It}_{\operatorname{init}}$은 원시 재귀 함수이다. PRR의 (1), (3)에 의해 $\operatorname{It}_{\operatorname{init}}(m, k) = 0$인 $\langle m, k \rangle$ 전체는 원시 재귀 관계이고($x = y$에 $\operatorname{It}_{\operatorname{init}}$과 $\operatorname{Const}^2_0$을 대입), BM의 (4)를 상한 $\operatorname{Proj}^1_1$로 쓰면 $\operatorname{lh}$는 원시 재귀 함수이다.

성분: PRR의 (1), (2), (3)에 의해 $1 \le i$이고 $i \le \operatorname{lh}(m)$인 $\langle m, i \rangle$ 전체는 원시 재귀 관계이고, $\langle m, i \rangle$에서 값이 $\operatorname{last}(\operatorname{It}_{\operatorname{init}}(m, \operatorname{lh}(m) \mathbin{\dot{-}} i))$인 함수는 PRF의 (4)에 의해 원시 재귀 함수이므로, PRR의 (5)에 의해 $(m)_i$의 함수는 원시 재귀 함수이다($g_0 = \operatorname{Const}^2_0$).

$g(m, n, j, t) = \operatorname{app}(t, (n)_{j+1})$은 $\operatorname{app}$에 $\operatorname{Proj}^4_4$와, 성분의 함수에 $\operatorname{Proj}^4_2$와 $\operatorname{Comp}_4(\operatorname{Succ}, \operatorname{Proj}^4_3)$을 합성한 것을 합성한 것이므로 원시 재귀 함수이고, PRF의 (4)에 의해 $C$도 그렇다. $L = \operatorname{Comp}_2(\operatorname{lh}, \operatorname{Proj}^2_2)$로 두면 $\operatorname{conc} = \operatorname{Comp}_2(C, \operatorname{Proj}^2_1, \operatorname{Proj}^2_2, L)$이므로 원시 재귀 함수이다. $\operatorname{rep}$은 정의에서 PRF의 (4)에 의해 원시 재귀 함수이다.

길이 $k$인 기호열의 부호: $k$에 대한 귀납법. $k = 0$이면 정의역은 $\{\varepsilon\}$이고 값 $\operatorname{code}(\varepsilon) = 0$이므로 $\operatorname{Zero}$이다. 길이 $k$인 $\vec{x}$에서 값이 $\operatorname{code}(\vec{x})$인 $k$자리 원시 재귀 함수 $c_k$가 있으면, $\vec{x} \frown \langle y \rangle$에서 (1)에 의해 $\operatorname{code}(\vec{x} \frown \langle y \rangle) = \operatorname{app}(c_k(\vec{x}), y)$이다. 오른쪽은 $\operatorname{app}$에 $c_k$를 $\operatorname{Proj}^{k+1}_1, \dots, \operatorname{Proj}^{k+1}_k$와 합성한 것과 $\operatorname{Proj}^{k+1}_{k+1}$을 합성한 것이므로($k = 0$이면 $\operatorname{Comp}_1(c_0)$) 원시 재귀 함수이다.

**(5)** $(k+2)$자리 관계 $S_0 = \{\langle \vec{x}, m, i \rangle : i = 0\} \cup S$와 $S_1 = \{\langle \vec{x}, m, i \rangle : 0 < i\} \cap S$는 PRR의 (1), (2), (3)에 의해 원시 재귀 관계이다. $1 \le i$인 것은 정확히 $0 < i$일 때이므로((Z1), (Z5)) (i)의 관계는 $\forall i \le \operatorname{lh}(m)\, S_0(\vec{x}, m, i)$이고 (ii)의 관계는 $\exists i \le \operatorname{lh}(m)\, S_1(\vec{x}, m, i)$이다. $\langle \vec{x}, m \rangle$에서 값이 $\operatorname{lh}(m)$인 상한은 $\operatorname{Comp}_{k+1}(\operatorname{lh}, \operatorname{Proj}^{k+1}_{k+1})$로 원시 재귀 함수이므로 PRR의 (4)의 마지막 문장에 의해 두 관계는 원시 재귀이다.
:::

## 예시와 반례

:::example[부호가 6 이하인 기호열]
(1)에 의해 부호 $m \ge 1$은 $m - 1 = \operatorname{pair}(c, a)$로 풀면 앞부분의 부호 $c$와 마지막 성분 $a$를 줍니다. [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 예시의 표로 풀면 다음과 같습니다.
$$
\begin{aligned}
0 &= \operatorname{code}(\varepsilon), \\
1 &= \operatorname{code}(0) \quad (0 = \operatorname{pair}(0, 0)), \\
2 &= \operatorname{code}(0, 0) \quad (1 = \operatorname{pair}(1, 0)), \\
3 &= \operatorname{code}(1) \quad (2 = \operatorname{pair}(0, 1)), \\
4 &= \operatorname{code}(0, 0, 0) \quad (3 = \operatorname{pair}(2, 0)), \\
5 &= \operatorname{code}(2) \quad (4 = \operatorname{pair}(0, 2)), \\
6 &= \operatorname{code}(0, 1) \quad (5 = \operatorname{pair}(1, 1))
\end{aligned}
$$
예를 들어 $6$은 $5 = \operatorname{pair}(1, 1)$에서 앞부분의 부호가 $1 = \operatorname{code}(0)$이고 마지막 성분이 $1$이므로 $\langle 0, 1 \rangle$의 부호입니다. 그래서 $\operatorname{lh}(6) = 2$, $(6)_1 = 0$, $(6)_2 = 1$입니다.
:::

:::example[$\langle 2, 3 \rangle$의 부호를 풀기]
$\operatorname{code}(2) = \operatorname{pair}(0, 2) + 1 = 5$이고 $\operatorname{code}(2, 3) = \operatorname{pair}(5, 3) + 1 = 2^5 \cdot 7 = 224$입니다. 거꾸로 $224 - 1 = 223$을 짝으로 풀면 $223 + 1 = 224 = 2^5 \cdot 7$, $7 = 2 \cdot 3 + 1$이므로 $\operatorname{init}(224) = 5$, $\operatorname{last}(224) = 3$입니다. 다시 $5 - 1 = 4 = \operatorname{pair}(0, 2)$이므로 $\operatorname{init}(5) = 0$, $\operatorname{last}(5) = 2$입니다. 따라서 $\operatorname{It}_{\operatorname{init}}(224, k)$는 $k = 0, 1, 2$에서 $224, 5, 0$이고 $\operatorname{lh}(224) = 2$, $(224)_1 = 2$, $(224)_2 = 3$입니다.
:::

:::counterexample[$+1$을 빼면]
부호의 정의에서 $1$을 더하지 않고 $\operatorname{code}'(\varepsilon) = 0$, $\operatorname{code}'(s \frown \langle a \rangle) = \operatorname{pair}(\operatorname{code}'(s), a)$로 정했다고 합시다. 그러면 $\operatorname{code}'(\langle 0 \rangle) = \operatorname{pair}(0, 0) = 0 = \operatorname{code}'(\varepsilon)$이고, $\operatorname{code}'(\langle 0, 0 \rangle) = 0$이기도 합니다. 끝에 $0$을 몇 개 붙였는지 부호로는 알 수 없으므로 이 함수는 단사가 아니고, 길이도 부호에서 읽을 수 없습니다.
:::

## 확인 질문

:::check[$\operatorname{code}(s) = \operatorname{len}(s)$인 기호열 $s$는?]
$\varepsilon$, $\langle 0 \rangle$, $\langle 0, 0 \rangle$ 셋입니다(부호는 $0, 1, 2$). (2)의 (i)의 증명처럼 끝에 성분을 하나 붙일 때마다 부호가 $1$ 이상 커지므로, 등식이 되려면 매번 정확히 $1$ 커져야 합니다. $\operatorname{pair}(c, a) + 1 = c + 1$은 $2^c(2a + 1) = c + 1$이므로 $a = 0$이고 $2^c = c + 1$, 곧 $c = 0$이나 $c = 1$입니다($c \ge 2$이면 $c$에 대한 귀납법으로 $2^c \ge c + 2$입니다. $2^2 = 4$이고 $2^{c+1} = 2 \cdot 2^c \ge 2c + 4 \ge c + 3$입니다). 그래서 앞부분의 부호가 $0$, $1$일 때 $0$을 붙이는 것만 되고, 부호가 $2$인 $\langle 0, 0 \rangle$에서는 무엇을 붙여도 부호가 $2$ 이상 커집니다.
:::

:::check[$(5)_0$, $(5)_1$, $(5)_2$는?]
$5 = \operatorname{code}(2)$이므로 $\operatorname{lh}(5) = 1$이고 (3)의 (iii)에 의해 $(5)_1 = 2$, $(5)_0 = 0$, $(5)_2 = 0$입니다. 범위 밖의 성분 $0$은 성분 $0$과 값으로는 구별되지 않으므로, 성분을 읽을 때는 $1 \le i \le \operatorname{lh}(m)$인지를 함께 봅니다.
:::
