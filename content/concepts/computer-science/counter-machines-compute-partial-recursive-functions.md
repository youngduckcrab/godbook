---
title: 부분 재귀 함수는 계수기 기계로 계산된다
title_en: Counter Machines Compute All Partial Recursive Functions
aliases: [계수기 기계와 부분 재귀 함수, 계수기 기계의 정지 문제, 민스키 기계의 계산 능력, counter machines compute partial recursive functions, halting problem for counter machines]
kind: theorem
field: computer-science
msc: ["68Q04", "03D10", "03D20"]
level: undergrad
summary: 모든 부분 재귀 함수는 어떤 계수기 기계가 입력을 남기고 임시 계수기를 비우며 계산한다. 그래서 계산 가능 열거 집합마다 정확히 그 집합의 수를 입력할 때 멈추는 계수기 기계가 있고, 멈추는 입력 전체가 결정가능 집합이 아닌 계수기 기계가 있다.
requires: [counter-machine, building-counter-machines, partial-recursive-function, partial-functions-of-several-variables, primitive-recursive-function, unbounded-minimization, computably-enumerable-set, ce-sets-equivalent-definitions, decidable-set-and-relation, halting-problem, string-of-symbols, injective-surjective-bijective, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: afp-formal-languages
    loc: "Minsky.thy:435–528 (subsection Primitive recursive functions: mk_minsky_apply3, mk_minsky_comp3_3, mk_minsky_prim_rec, mk_minsky_PrimRec), Minsky.thy:530–693 (subsection Recursively enumerable sets as Minsky machines: ce_set_pair_by_minsky, ce_set_by_minsky), Minsky.thy:746–760 (minsky_reaching_0_not_computable), Minsky.thy:762–789 (rec_inseparable_fixed_minsky_reaching_0_1)"
    checked: original
    note: "출처는 1, 2, 3자리 원시 재귀 함수를 계산하는 기계를 만들고, 계산 가능 열거 집합의 기계는 원시 재귀 함수의 값이 0 인 y 를 차례로 찾는 되풀이 하나를 더해 만든다. 이 항목은 자리 수를 제한하지 않고 최소화까지 귀납법에 넣어 부분 재귀 함수 전체를 다루며, (2)는 계산 가능 열거 집합이 부분 재귀 함수의 정의역이라는 사실로 얻는다. 원시 재귀의 되풀이에서 한 걸음마다 지키는 등식은 mk_minsky_prim_rec 의 것과 같은 생각이다. 출처의 minsky_reaching_0_not_computable 은 기계와 처음 값을 함께 부호화한 수의 집합에 관한 것이고, 그 증명은 기계 하나를 정해 두고 입력만 바꾼 것을 환원에 쓴다. rec_inseparable_fixed_minsky_reaching_0_1 은 기계 하나를 정해 두고, 상태 0 에 이르는 입력과 상태 1 에 이르는 입력을 결정가능 집합으로 가를 수 없다고 진술한다. 여기의 (3)도 기계 하나를 정해 두고 입력만 바꾼다."
  - ref: coq-undecidability-context-free
    loc: "MM.v:92–96 (MM_computable)"
    checked: original
    note: "계수기 기계로 계산할 수 있는 관계의 정의만 견주었다. 이 파일은 정의만 담고 있다."
  - ref: moore-automata-languages-grammars
    loc: "7절, p.15"
    checked: original
    note: "입력을 한 글자씩 읽으며 걸음마다 계수기를 1 씩 바꾸는 오토마톤을 다루고, 글자마다 한 걸음이라는 제한을 풀면 계수기 두 개로도 모든 계산을 할 수 있다고 증명 없이 적는다. 이 항목은 계수기의 개수를 둘로 줄이지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 단원을 끝까지 읽고, 부호와 한계의 식, 배치의 짝, 환원의 방향을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
계수기 기계 $\mathcal{N} = (Q, q_0, h, I)$, 멈춘다, 깨끗하게 계산한다, 모든 값이 $0$인 기호열 $\vec{0}_m$은 [[counter-machine|계수기 기계]]의 것이다. 부분 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, $k$자리 부분함수는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이다. 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이고, 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. 수는 $0$ 이상인 정수이다. 다음이 성립한다.

1. (부분 재귀 함수) $k \ge 0$이고 $f$가 $k$자리 부분함수이며 부분 재귀 함수이면, $f$를 $k$자리 부분함수로 깨끗하게 계산하는 계수기 기계가 있다.
2. (계산 가능 열거 집합) $A \subseteq \mathbb{Z}_{\ge 0}$가 계산 가능 열거 집합이면, 계수기의 개수 $r \ge 2$가 같은 다음 두 계수기 기계가 있다.
   - (i) 모든 수 $x$에서, $(q_0, \langle x \rangle \frown \vec{0}_{r-1})$에서 멈추는 것이 정확히 $x \in A$일 때인 $\mathcal{N} = (Q, q_0, h, I)$.
   - (ii) $q_0' \ne h'$이고, 모든 수 $x$에서, $(q_0', \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추는 것이 정확히 $x \in A$일 때인 $\mathcal{N}' = (Q', q_0', h', I')$.
3. (정지 문제) 계수기 기계 $\mathcal{N} = (Q, q_0, h, I)$ 가운데, $(q_0, \langle x \rangle \frown \vec{0}_{r-1})$에서 멈추는 수 $x$ 전체의 집합이 결정가능 집합이 아닌 것이 있다($r$는 $\mathcal{N}$의 계수기의 개수). $q_0 \ne h$이고, $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추는 수 $x$ 전체의 집합이 결정가능 집합이 아닌 것도 있다.
:::

:::english
Counter machines $\mathcal{N} = (Q, q_0, h, I)$, halting, clean computation and the string $\vec{0}_m$ all of whose values are $0$ are as in "counter machine". Partial recursive functions are as in "partial recursive functions and recursive functions", $k$-place partial functions are as in "composition and primitive recursion of partial functions of several variables", computably enumerable sets are as in "computably enumerable set", and decidable sets are as in "recursive relations and decidable sets". Numbers are integers $\ge 0$. The following hold.

1. (Partial recursive functions) If $k \ge 0$ and $f$ is a $k$-place partial function that is partial recursive, then there is a counter machine that computes $f$ cleanly as a $k$-place partial function.
2. (Computably enumerable sets) If $A \subseteq \mathbb{Z}_{\ge 0}$ is computably enumerable, there are the following two counter machines with the same number $r \ge 2$ of counters. (i) A machine $\mathcal{N} = (Q, q_0, h, I)$ such that for every number $x$, it halts from $(q_0, \langle x \rangle \frown \vec{0}_{r-1})$ exactly when $x \in A$. (ii) A machine $\mathcal{N}' = (Q', q_0', h', I')$ with $q_0' \ne h'$ such that for every number $x$, it halts from $(q_0', \langle x + 1 \rangle \frown \vec{0}_{r-1})$ exactly when $x \in A$.
3. (Halting problem) There is a counter machine $\mathcal{N} = (Q, q_0, h, I)$, with $r$ counters, such that the set of all numbers $x$ for which it halts from $(q_0, \langle x \rangle \frown \vec{0}_{r-1})$ is not decidable. There is also one with $q_0 \ne h$ such that the set of all numbers $x$ for which it halts from $(q_0, \langle x + 1 \rangle \frown \vec{0}_{r-1})$ is not decidable.
:::

## 직관

계수기 기계의 명령은 하나 늘리기, 그리고 비었는지 보며 하나 줄이기뿐입니다. 그런데도 덧셈, 곱셈, 소수의 판정처럼 재귀 함수로 할 수 있는 계산은 모두 할 수 있다는 것이 (1)입니다.

부분 재귀 함수는 기본 함수에서 출발해 합성, 원시 재귀, 최소화를 유한 번 써서 만든 것입니다. 그래서 세 가지 만드는 법을 기계로 흉내 내면 됩니다. 합성은 안쪽 함수들의 값을 따로따로 구해 놓고 바깥 함수의 기계에 넣는 일입니다. 원시 재귀는 프로그램의 `for` 문과 같아서, 남은 횟수를 세는 계수기가 $0$이 될 때까지 되풀이합니다. 최소화는 `while` 문과 같아서, $y = 0, 1, 2, \dots$를 차례로 넣어 보다가 값이 $0$이면 그만둡니다. 이때 끝나지 않을 수 있고, 바로 그때가 부분함수가 정의되지 않는 때입니다.

부품을 되풀이해 쓰려면 앞 부품이 어지른 계수기가 남아 있지 않아야 합니다. "깨끗하게"라는 조건이 이 일을 합니다. 부품마다 입력을 남기고 임시 계수기를 비우므로, 임시 계수기 몇 개를 여러 부품이 돌려 쓸 수 있습니다.

(3)은 기계 하나를 정해 두어도 어떤 입력에서 멈추는지를 계산으로 가려낼 수 없다는 것입니다. 규칙이 이렇게 단순한 기계에서도 그렇습니다. (2)(ii)와 (3)의 둘째 문장은 입력 $x$ 대신 $x + 1$을 넣는 꼴입니다. 첫째 계수기의 처음 값이 늘 양수가 되고 시작 상태가 멈춤 상태와 다르므로, 계산이 적어도 한 걸음은 있습니다.

## 증명

:::idea
부분 재귀 함수에 대한 귀납 원리를 쓴다. 합성은 이어 하기로, 원시 재귀와 최소화는 되풀이로 흉내 낸다. 원시 재귀에서는 $i$번 되풀이한 뒤에 누적하는 계수기에 $h(\vec{x}, i)$가 들어 있게 한다.
:::

:::hint
$f$를 깨끗하게 계산하는 기계의 계수기를 단사 $\sigma$로 옮기면, 인자가 $\sigma(1), \dots, \sigma(k)$에 있고 $\sigma(k+1)$과 임시 계수기가 $0$일 때 $\sigma(k + 1)$만 $f$의 값으로 바뀐다.
:::

:::hint
원시 재귀 $h = \operatorname{Rec}(f, g)$에서는 $y$를 복사한 계수기 $u$를 하나씩 줄이며 되풀이하고, 몇 번째인지를 다른 계수기 $c$로 센다. 되풀이의 몸통은 $g(\vec{x}, c, a)$를 구해 $a$에 옮기고 $c$를 $1$ 늘린다.
:::

:::hint
(2)는 $A$를 정의역으로 하는 $1$자리 부분 재귀 함수에 (1)을 쓴다. $x + 1$을 넣는 기계는 먼저 첫째 계수기를 하나 줄이게 하면 된다.
:::

:::proof
$\mathrm{CM}_r$, $F^{\sigma}$, $G \circ F$, $\operatorname{Lp}_i$, $\rhd$, $\operatorname{Id}_r$, $\operatorname{Up}_i$, $\operatorname{Dn}_i$, $\operatorname{Mv}_{i,J}$, $\operatorname{Cp}_{i,j,t}$는 [[building-counter-machines|계수기 기계 이어 붙이기]]의 것이고, 그 번호를 "BM"을 붙여 인용한다. $W_r$는 $\mathbb{Z}_{\ge 0}$ 위의 길이 $r$인 기호열 전체의 집합이다. 여러 일을 차례로 한다고 적은 것은 그 순서로 이어 하기를 한 것이고, BM (3)에 의해 $\mathrm{CM}_r$의 원소들을 이어 하면 $\mathrm{CM}_r$의 원소이다. 이어 한 것은 도중의 일이 모두 정의될 때만 정의된다. $x \in W_r$의 $i$에서의 값을 $i$번 계수기의 값이라 한다.

**옮겨 쓴 부품.** $f$가 $k$자리 부분함수이고, 계수기가 $r_f$개인 기계가 $f$를 깨끗하게 계산한다고 하고, 그 결과 부분함수를 $F$라 하자. $\sigma : \{1, \dots, r_f\} \to \{1, \dots, s\}$가 단사이고, $x \in W_s$는 $1 \le j \le k$에서 $x(\sigma(j)) = a_j$, $k < j \le r_f$에서 $x(\sigma(j)) = 0$이라 하자. 그러면 $x \circ \sigma = \langle a_1, \dots, a_k \rangle \frown \vec{0}_{r_f - k}$이므로, 깨끗하게 계산한다는 것과 $F^{\sigma}$의 정의에 의해 다음이 성립한다. 이것을 $(\ast)$로 인용한다.
- $x \in \operatorname{dom} F^{\sigma}$인 것은 정확히 $\langle a_1, \dots, a_k \rangle \in \operatorname{dom} f$일 때이다. 그때 $F^{\sigma}(x)$는 $x$에서 $\sigma(k + 1)$번 계수기의 값만 $f(a_1, \dots, a_k)$로 바꾼 것이다.

또 BM (2)에 의해 $F^{\sigma} \in \mathrm{CM}_s$이다.

**(1)** $f$가 $k$자리 부분함수인 모든 $k$에서 $f$를 $k$자리 부분함수로 깨끗하게 계산하는 기계가 있는 $f \in \operatorname{PFun}$ 전체의 집합을 $T$라 하자. [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (2)의 네 조건을 보이면 모든 부분 재귀 함수가 $T$의 원소이다.

먼저 $\emptyset \in T$이다. $k \ge 0$일 때 계수기가 $k + 1$개이고 상태가 $0$, $1$이며 $q_0 = 0$, $h = 1$, $I(0) = \operatorname{inc}(1, 0)$인 기계는 모든 배치 $(0, x)$의 다음 배치의 상태가 다시 $0$이므로 $(0, x)$에서 멈추지 않는다. 따라서 $k$자리 부분함수 $\emptyset$을 깨끗하게 계산한다. $\emptyset$이 아닌 부분함수는 자리 수가 하나뿐이므로([[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (1)(i)), 아래에서는 그 자리 수의 기계 하나를 만들면 된다. 만들어지는 부분함수가 $\emptyset$일 때에도 아래의 기계는 적힌 자리 수의 부분함수로서 그것을 깨끗하게 계산하지만, $T$의 원소라는 것은 이미 보였다.

**(a) 기본 함수.** $\operatorname{Zero}$는 $0$자리이고 $\operatorname{Id}_1(\langle 0 \rangle) = \langle 0 \rangle = \langle \operatorname{Zero}(\varepsilon) \rangle$이므로 BM (5)(i)의 기계가 깨끗하게 계산한다. $\operatorname{Succ}$는 $r = 3$에서 $\operatorname{Up}_2 \circ \operatorname{Cp}_{1,2,3}$이 $\langle x, 0, 0 \rangle$을 $\langle x, x + 1, 0 \rangle$으로 보내므로 BM (3), (5), (7)에 의한다. $\operatorname{Proj}^k_i$는 $r = k + 2$에서 $\operatorname{Cp}_{i, k+1, k+2}$가 $\vec{x} \frown \langle 0, 0 \rangle$을 $\vec{x} \frown \langle x_i, 0 \rangle$으로 보내므로 BM (7)에 의한다($i \le k$이므로 세 번호는 서로 다르다).

**(b) 합성.** $f$가 $k$자리, $g_1, \dots, g_k$가 $n$자리 부분함수이고 모두 $T$의 원소라 하자. $f$를 깨끗하게 계산하는 계수기 $r_f$개짜리 기계와 $g_i$를 깨끗하게 계산하는 계수기 $r_i$개짜리 기계의 결과 부분함수를 $F$, $G_i$라 하자. $r_f - k - 1$과 $r_i - n - 1$($1 \le i \le k$) 가운데 가장 큰 것을 $m$이라 하면 $m \ge 0$이다. $s = n + 1 + k + m$으로 두고 계수기를 다음과 같이 나누어 쓴다.

| 번호 | 쓰임 |
|---|---|
| $1, \dots, n$ | 입력 $\vec{x}$ |
| $n + 1$ | 출력 |
| $n + 1 + i$ ($1 \le i \le k$) | $g_i(\vec{x})$ |
| $n + 1 + k + l$ ($1 \le l \le m$) | 임시 |

$\vec{x} \frown \vec{0}_{s-n}$에서 시작해 다음을 차례로 한다.
- $i = 1, \dots, k$의 순서로 $G_i^{\sigma_i}$. 여기서 $\sigma_i$는 $j \le n$을 $j$로, $n + 1$을 $n + 1 + i$로, $n + 1 + l$을 $n + 1 + k + l$로 보낸다($1 \le l \le r_i - n - 1$).
- $F^{\sigma}$. 여기서 $\sigma$는 $j \le k$를 $n + 1 + j$로, $k + 1$을 $n + 1$로, $k + 1 + l$을 $n + 1 + k + l$로 보낸다($1 \le l \le r_f - k - 1$).
- $i = 1, \dots, k$의 순서로 $\operatorname{Mv}_{n+1+i, \emptyset}$.

$\sigma_i$와 $\sigma$는 단사이다. $(\ast)$에 의해, 첫째 줄은 정확히 $\vec{x}$가 모든 $\operatorname{dom} g_i$의 원소일 때 정의되고 그때 $n + 1 + i$번 계수기를 $g_i(\vec{x})$로 바꾼다. 이때 출력과 임시 계수기는 $0$이다. 둘째 줄은 정확히 $\langle g_1(\vec{x}), \dots, g_k(\vec{x}) \rangle \in \operatorname{dom} f$일 때 정의되고 $n + 1$번 계수기를 $f(g_1(\vec{x}), \dots, g_k(\vec{x}))$로 바꾼다. 셋째 줄은 $g_i(\vec{x})$를 적은 계수기를 $0$으로 되돌린다. 따라서 이어 한 것은 $\operatorname{Comp}_n(f, g_1, \dots, g_k)$를 깨끗하게 계산하는 기계의 결과 부분함수이다. $k = 0$이면 첫째와 셋째 줄이 없고, 이때에도 맞는다.

**(c) 원시 재귀.** $f$가 $k$자리, $g$가 $(k+2)$자리 부분함수이고 둘 다 $T$의 원소라 하자. $h = \operatorname{Rec}(f, g)$로 두고, $F$, $G$, $r_f$, $r_g$를 앞과 같이 정한다. $r_f - k - 1$과 $r_g - k - 3$ 가운데 큰 것을 $m$이라 하면 $m \ge 0$이다. $s = k + 5 + m$으로 두고 계수기를 다음과 같이 나누어 쓴다.

| 번호 | 이름 | 쓰임 |
|---|---|---|
| $1, \dots, k$ | | 입력 $\vec{x}$ |
| $k + 1$ | | 입력 $y$ |
| $k + 2$ | $a$ | 누적하는 값, 출력 |
| $k + 3$ | $u$ | 남은 횟수 |
| $k + 4$ | $c$ | 되풀이한 횟수 |
| $k + 5$ | $b$ | 새 값 |
| $k + 5 + l$ ($1 \le l \le m$) | | 임시 |

되풀이의 몸통 $B$를 다음을 차례로 하는 것으로 정한다: $G^{\tau}$, $\operatorname{Mv}_{a, \emptyset}$, $\operatorname{Mv}_{b, \{a\}}$, $\operatorname{Up}_c$. 여기서 $\tau$는 $j \le k$를 $j$로, $k + 1$을 $c$로, $k + 2$를 $a$로, $k + 3$을 $b$로, $k + 3 + l$을 $k + 5 + l$로 보낸다. $\vec{x} \frown \langle y \rangle \frown \vec{0}_{s-k-1}$에서 시작해 다음을 차례로 한다.
- $\operatorname{Cp}_{k+1, u, b}$.
- $F^{\sigma}$. 여기서 $\sigma$는 $j \le k$를 $j$로, $k + 1$을 $a$로, $k + 1 + l$을 $k + 5 + l$로 보낸다.
- $\operatorname{Lp}_u(B)$.
- $\operatorname{Mv}_{c, \emptyset}$.

BM (2)–(7)에 의해 이어 한 것은 $\mathrm{CM}_s$의 원소이다. $h$가 $\langle \vec{x}, i \rangle$에서 정의되고 $0 \le i \le y$일 때, $1, \dots, k + 1$번의 값이 $\vec{x}$, $y$이고 $a$, $u$, $c$, $b$의 값이 차례로 $h(\vec{x}, i)$, $y - i$, $i$, $0$이며 임시 계수기의 값이 $0$인 $W_s$의 원소를 $w_i$로 쓴다.

첫째와 둘째 줄이 정의되는 것은 $(\ast)$에 의해 정확히 $\vec{x} \in \operatorname{dom} f$일 때, 곧 $h$가 $\langle \vec{x}, 0 \rangle$에서 정의될 때이고, 그때 이르는 곳은 $w_0$이다. $i < y$이고 $h$가 $\langle \vec{x}, i \rangle$에서 정의된다고 하자. $w_i(u) = y - i \ge 1$이고, $w_i$에서 $u$를 하나 줄인 것에서 $G^{\tau}$는 $(\ast)$에 의해 정확히 $\langle \vec{x}, i, h(\vec{x}, i) \rangle \in \operatorname{dom} g$일 때, 곧 $h$가 $\langle \vec{x}, i + 1 \rangle$에서 정의될 때 정의된다. 그때 $b$의 값이 $g(\vec{x}, i, h(\vec{x}, i)) = h(\vec{x}, i + 1)$이 되고, 이어서 $a$를 비우고 $b$의 값을 $a$로 옮기고 $c$를 $1$ 늘리면 $w_{i+1}$이다. 곧 $w_i \rhd w_{i+1}$이다.

$h$가 $\langle \vec{x}, y \rangle$에서 정의되면, [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (3)(i)에 의해 모든 $i \le y$에서 $h$가 $\langle \vec{x}, i \rangle$에서 정의된다. 따라서 $w_0, w_1, \dots, w_y$는 사슬이고 $w_y(u) = 0$이므로 $\operatorname{Lp}_u(B)(w_0) = w_y$이다. $c$를 비우면 $\vec{x} \frown \langle y, h(\vec{x}, y) \rangle \frown \vec{0}_{s-k-2}$이다.

$h$가 $\langle \vec{x}, y \rangle$에서 정의되지 않으면, $h$가 $\langle \vec{x}, i \rangle$에서 정의되지 않는 가장 작은 $i \le y$를 잡는다. $i = 0$이면 둘째 줄이 정의되지 않는다. $i \ge 1$이면 $w_0, \dots, w_{i-1}$이 사슬이고, 위에서 보인 것에 의해 $w_{i-1}$에서 $u$를 하나 줄인 것에서 $B$가 정의되지 않는다. BM (4)(iii)에 의해 $\operatorname{Lp}_u(B)$는 $w_{i-1}$에서 정의되지 않고, BM (4)(ii)를 거듭 쓰면 $w_0$에서도 정의되지 않는다. 그러므로 이어 한 것은 $h$를 $(k+1)$자리 부분함수로 깨끗하게 계산하는 기계의 결과 부분함수이다.

**(d) 최소화.** $g$가 $(k+1)$자리 부분함수이고 $T$의 원소라 하자. $g$를 깨끗하게 계산하는 기계의 계수기의 개수를 $s$, 결과 부분함수를 $G$라 하자. $s \ge k + 2$이다. $c = k + 1$, $v = k + 2$로 두고, $\operatorname{Mv}_{v, \emptyset}$, $\operatorname{Up}_c$, $G$를 차례로 하는 것을 $B$라 하자. $\vec{x} \frown \vec{0}_{s-k}$에서 시작해 $G$를 하고 $\operatorname{Lp}_v(B)$를 하는 것을 생각한다. 이것은 $\mathrm{CM}_s$의 원소이다.

$g$가 $\langle \vec{x}, i \rangle$에서 정의될 때 $w_i = \vec{x} \frown \langle i, g(\vec{x}, i) \rangle \frown \vec{0}_{s-k-2}$로 쓴다. 시작한 곳은 $\vec{x} \frown \langle 0 \rangle \frown \vec{0}_{s-k-1}$이므로, 처음의 $G$는 정확히 $g$가 $\langle \vec{x}, 0 \rangle$에서 정의될 때 정의되고 그때 $w_0$에 이른다. $g$가 $\langle \vec{x}, i \rangle$에서 정의되고 값이 $1$ 이상이라 하자. $w_i$에서 $v$를 하나 줄이고 비우고 $c$를 $1$ 늘리면 $\vec{x} \frown \langle i + 1 \rangle \frown \vec{0}_{s-k-1}$이므로, $g$가 $\langle \vec{x}, i + 1 \rangle$에서 정의되면 $w_i \rhd w_{i+1}$이고, 정의되지 않으면 $w_i$에서 $v$를 하나 줄인 것에서 $B$가 정의되지 않는다. [[unbounded-minimization|최소화]]의 정의에 따라 세 경우를 본다.
- $\vec{x}$에서의 영점 후보 $y$가 있을 때: $w_0, \dots, w_y$는 사슬이고 $w_y(v) = 0$이므로 이르는 곳은 $w_y = \vec{x} \frown \langle y \rangle \frown \vec{0}_{s-k-1}$이고, $y = \operatorname{Mn}(g)(\vec{x})$이다.
- $g$가 $\langle \vec{x}, i \rangle$에서 정의되지 않는 $i$가 있고, 그런 가장 작은 $i$보다 작은 모든 $i'$에서 $g(\vec{x}, i') \ne 0$일 때: $i = 0$이면 처음의 $G$가 정의되지 않는다. $i \ge 1$이면 (c)에서처럼 BM (4)(iii)과 (ii)에 의해 $\operatorname{Lp}_v(B)$는 $w_0$에서 정의되지 않는다. 영점 후보도 없다.
- 모든 $i$에서 $g$가 $\langle \vec{x}, i \rangle$에서 정의되고 $g(\vec{x}, i) \ne 0$일 때: 모든 $m \ge 0$에서 $w_0, \dots, w_m$이 길이 $m$인 사슬이므로 BM (4)(iii)에 의해 $\operatorname{Lp}_v(B)$는 $w_0$에서 정의되지 않는다. 영점 후보도 없다.

이 셋이 모든 경우이다. $g(\vec{x}, i) = 0$이거나 $g$가 $\langle \vec{x}, i \rangle$에서 정의되지 않는 $i$가 없으면 셋째이고, 있으면 그런 가장 작은 $i$에서 앞의 것이면 첫째, 뒤의 것이면 둘째이다. 따라서 이어 한 것은 $\operatorname{Mn}(g)$를 $k$자리 부분함수로 깨끗하게 계산하는 기계의 결과 부분함수이다. 네 조건이 모두 성립하므로 (1)이 증명되었다.

**(2)** [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (1)에 의해 $1$자리 부분 재귀 함수 $f$로서 $\langle x \rangle \in \operatorname{dom} f$인 것이 정확히 $x \in A$일 때인 것이 있다. (1)에 의해 $f$를 $1$자리 부분함수로 깨끗하게 계산하는 기계 $\mathcal{N}$이 있고, 계수기의 개수 $r$는 $2$ 이상이다. 이 $\mathcal{N}$이 (i)의 기계이다.

$F = \Phi_{\mathcal{N}}$이라 하면 BM (3)과 (5)(iii)에 의해 $F \circ \operatorname{Dn}_1 = \Phi_{\mathcal{N}'}$인 기계 $\mathcal{N}' = (Q', q_0', h', I')$이 있고 계수기는 $r$개이다. $\operatorname{Dn}_1$은 $\langle x + 1 \rangle \frown \vec{0}_{r-1}$을 $\langle x \rangle \frown \vec{0}_{r-1}$로 보내므로, $\mathcal{N}'$이 $(q_0', \langle x + 1 \rangle \frown \vec{0}_{r-1})$에서 멈추는 것은 정확히 $x \in A$일 때이다. $q_0' = h'$이면 모든 $(q_0', x)$가 멈춤 배치이므로 $\Phi_{\mathcal{N}'}$의 정의역이 $W_r$ 전체인데, $\operatorname{Dn}_1$이 $\vec{0}_r$에서 정의되지 않으므로 $F \circ \operatorname{Dn}_1$도 거기서 정의되지 않는다. 따라서 $q_0' \ne h'$이다.

**(3)** [[halting-problem|정지 문제]]의 (1)과 (2)에 의해 정지 집합 $\mathrm{K}$는 계산 가능 열거 집합이고 결정가능 집합이 아니다. $A = \mathrm{K}$로 (2)를 쓰면 두 집합은 모두 $\mathrm{K}$이다.
:::

## 예시와 반례

:::example[원시 재귀의 기계로 3 + 2 계산하기]
덧셈은 $h(x, 0) = x$, $h(x, y + 1) = h(x, y) + 1$입니다. $k = 1$이고 $f(x) = x$, $g(x, i, z) = z + 1$입니다. 증명의 (c)의 기계가 $x = 3$, $y = 2$에서 되풀이의 첫 상태로 돌아올 때마다의 값을 적으면 다음과 같습니다. 임시 계수기는 늘 $0$이므로 적지 않았습니다.

| 때 | $x$ | $y$ | $a$ | $u$ | $c$ | $b$ |
|---|---|---|---|---|---|---|
| 시작 | $3$ | $2$ | $0$ | $0$ | $0$ | $0$ |
| 복사한 뒤 | $3$ | $2$ | $0$ | $2$ | $0$ | $0$ |
| $w_0$ | $3$ | $2$ | $3$ | $2$ | $0$ | $0$ |
| $w_1$ | $3$ | $2$ | $4$ | $1$ | $1$ | $0$ |
| $w_2$ | $3$ | $2$ | $5$ | $0$ | $2$ | $0$ |
| 끝 | $3$ | $2$ | $5$ | $0$ | $0$ | $0$ |

끝의 값에서 입력 $3$, $2$가 그대로 남아 있고 바로 다음 계수기에 답 $5$가 있으며 나머지는 $0$입니다.
:::

:::example[최소화의 기계가 멈추지 않는 입력]
$g(x, y)$를 $2y = x$이면 $0$, 아니면 $1$이라 합시다. $\operatorname{Mn}(g)$는 짝수 $x$에서 $x / 2$이고 홀수에서 정의되지 않습니다. 증명의 (d)의 기계는 $x = 4$이면 $y = 0, 1, 2$를 차례로 넣어 $g$의 값 $1, 1, 0$을 얻고 $\langle 4, 2, 0, \dots \rangle$에서 멈춥니다. $x = 3$이면 $g$의 값이 늘 $1$이므로 $y$를 늘리는 되풀이가 끝나지 않습니다.
:::

:::counterexample[비우기를 빠뜨린 부품]
다음 수 함수의 기계 $\operatorname{Up}_2 \circ \operatorname{Cp}_{1,2,3}$에 $\langle x, 1, 0 \rangle$을 넣으면 $\langle x, x + 2, 0 \rangle$이 되어 답이 $1$ 큽니다. 복사가 원래 있던 $1$에 더하기 때문입니다. 원시 재귀의 몸통에서 $a$를 비우지 않고 $b$를 옮겨 더하면 같은 일이 생깁니다. $3 + 2$를 계산할 때 $w_0$의 $a = 3$에 새 값 $4$가 더해져 $7$이 되고, 다음에는 $7$에 $8$이 더해져 $15$가 됩니다.
:::

:::counterexample[멈추지 않는 것과 0 을 답하는 것]
$\emptyset$과 값이 늘 $0$인 $1$자리 함수는 다른 부분함수입니다. 상태가 멈춤 상태 하나뿐이고 계수기가 $2$개인 기계는 $\langle x, 0 \rangle$에서 곧바로 멈추므로 뒤의 것을 깨끗하게 계산하지만 앞의 것은 아닙니다. 앞의 것을 깨끗하게 계산하려면 어느 입력에서도 멈추지 않아야 합니다. (2)에서 $A$의 원소가 아니라는 것은 답 $0$으로 나타나지 않고 멈추지 않는 것으로 나타납니다.
:::

## 확인 질문

:::check[집합 A 가 결정가능하면 (2)의 기계 말고, 모든 입력에서 멈추며 A 의 원소인지 답하는 기계도 있을까요?]
있습니다. $A$의 특성함수는 재귀 함수이므로 (1)에 의해 그것을 깨끗하게 계산하는 기계가 있습니다. 특성함수가 전역이므로 이 기계는 모든 $\langle x \rangle \frown \vec{0}_{r-1}$에서 멈추고, 둘째 계수기에 특성함수의 값을 남깁니다.
:::

:::check[(2)(ii)의 기계는 첫째 계수기까지 모두 0 인 배치에서 시작하면 어떻게 되는가?]
증명에서 만든 $\mathcal{N}'$은 $F \circ \operatorname{Dn}_1$을 결과 부분함수로 갖고, $\operatorname{Dn}_1$은 $\vec{0}_r$에서 정의되지 않으므로 멈추지 않습니다. $\operatorname{Dn}_1$을 주는 기계는 첫째 계수기가 $0$이면 같은 상태에 머무르며 다시 줄이려 하기 때문입니다.
:::
