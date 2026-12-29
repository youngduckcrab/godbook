---
title: 지수 시간과 NP
title_en: Exponential Time and NP
aliases: [EXP, EXPTIME, 지수 시간, 채운 언어, 채우기, exponential time, padding, NP is contained in EXP]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: 걸음 수가 2 의 다항식 제곱 이하인 기계로 결정되는 언어의 모임을 EXP 라 한다. 입력 뒤에 지수 길이의 단어를 붙이면 지수 시간의 계산이 다항 시간의 계산으로 바뀐다. 이것으로 가능한 증명서를 모두 확인해 보는 방법이 지수 시간에 끝난다는 것, 곧 NP 가 EXP 에 포함된다는 것을 증명한다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, single-tape-simulation, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, clocked-universal-function, class-np, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "lec_11_running_time.md:128–133 (#PandEXPdef); lec_13_Cook_Levin.md:191 (#NPinEXP), 202–204 (P, NP, EXP 의 포함); lec_11_running_time.md:907 (#definitionofP)"
    checked: original
    note: "EXP 를 2 의 다항식 제곱 걸음으로 정의하고, NP 가 EXP 에 포함된다는 것은 풀이가 있는 연습문제이다. 증명서를 하나씩 확인한다는 생각은 같고, 이 항목은 걸음 수를 채운 언어로 센다. 907 행은 EXP 가 TIME(2^(n^c)) 들의 합집합임을 보이라는 연습문제로, (2)의 (i)과 같은 물음이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/EXP.lean:76 (EXP), 149 (P_subset_EXP), 171 (setOf_mem_E_of_computableInPolyTime_pad); Complexity/Computability/Complexity/Classes/Inclusions.lean:192 (NP_subset_EXP)"
    checked: original
    note: "출처의 171 행은 입력 y 뒤에 길이 2^|y| 를 붙인 문제가 다항 시간에 풀리면 원래 문제가 2 의 일차식 제곱 시간에 풀린다는 정리이다. (3)의 (ii)는 지수를 다항식으로 넓힌 것이다. NP_subset_EXP 는 (4)에 해당하고, 출처는 다항 공간의 모임을 거쳐 증명한다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:24285 (Nondeterministic simulation costs at most an exponential)"
    checked: original
    note: "비결정적 기계의 갈래를 모두 따라가면 지수 시간이 든다는 정리이다. 이 항목은 기계의 갈래 대신 증명서를 센다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계의 글자는 [[turing-machine|튜링 기계]], 입력 알파벳, 수, $T$ 시간 안에 결정한다는 것, $\operatorname{DTIME}(T)$, 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이고, $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]]의 것이다. $2^n$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $A$는 입력 알파벳이다.

**지수 시간.** 수 $C$, $d$가 있어 $L \in \operatorname{DTIME}(2^{C n^d + C})$인 언어 $L$ 전체의 모임을 **$\mathsf{EXP}$**(exponential time)라 한다.

**채운 언어.** $C$, $d$가 수이고 $q(n) = C n^d + C$라 하자. $L \subseteq A^*$에 대하여 관계
$$
\begin{aligned}
\operatorname{Pad}_q(L) = \{&(x, 1^{2^{q(|x|)}}) : \\
&x \in L\} \\
\subseteq{} &A^* \times \{1\}^*
\end{aligned}
$$
를 $L$을 $q$로 **채운 것**(padding)이라 한다.

다음이 성립한다.

1. (상한의 모양) $S$와 $T$가 다항식으로 유계인 함수이면 수 $C, d \ge 1$이 있어 모든 수 $n$에서
   $$
   \begin{aligned}
   &T(n) \cdot 2^{S(n)} + T(n) \\
   &\quad \le 2^{C n^d + C}
   \end{aligned}
   $$
   이다.
2. ($\mathsf{EXP}$) $L \subseteq A^*$라 하자.
   - (i) 다음 셋은 서로 같다. $L \in \mathsf{EXP}$이다. 다항식으로 유계인 $S$, $T$와, $A$ 위의 언어 $L$을 $T(n) \cdot 2^{S(n)} + T(n)$ 시간 안에 결정하는 기계가 있다. 수 $C, d \ge 1$과, $A$ 위의 언어 $L$을 $2^{Cn^d + C}$ 시간 안에 결정하는 테이프가 $1$개인 기계가 있다.
   - (ii) $L \in \mathsf{EXP}$이면 $A^* - L \in \mathsf{EXP}$이다. $L_1, L_2 \in \mathsf{EXP}$이면 $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{EXP}$이다.
   - (iii) $\mathsf{P} \subseteq \mathsf{EXP}$이다.
3. (채우기) $L \subseteq A^*$이고 $q(n) = Cn^d + C$라 하자($C$, $d$는 수).
   - (i) $S$가 모든 $n$에서 $S(n) \le q(n)$인 함수이고 $A$ 위의 언어 $L$을 $2^{S(n)}$ 시간 안에 결정하는 테이프가 $1$개인 기계가 있으면 $\operatorname{Pad}_q(L) \in \mathsf{P}$이다.
   - (ii) $\operatorname{Pad}_q(L) \in \mathsf{P}$이면 $L \in \mathsf{EXP}$이다.
   - (iii) 따라서 $L \in \mathsf{EXP}$인 것은 정확히, $q(n) = Cn^d + C$로서 $\operatorname{Pad}_q(L) \in \mathsf{P}$인 수 $C$, $d$가 있을 때이다.
4. ($\mathsf{NP}$) $\mathsf{NP} \subseteq \mathsf{EXP}$이고 $\mathsf{coNP} \subseteq \mathsf{EXP}$이다. 따라서 $\mathsf{P} \subseteq \mathsf{NP} \subseteq \mathsf{EXP}$이다.
:::

:::english
The letters of Turing machines are as in "Turing machine"; input alphabets, numbers, deciding in time $T$, $\operatorname{DTIME}(T)$ and polynomially bounded functions are as in "time and space of a Turing machine"; $\mathsf{P}$ is as in "polynomial-time function", and $\mathsf{NP}$ and $\mathsf{coNP}$ as in "certificates and the class NP". $2^n$ is as in "powers of a prime and their divisors". $A$ is an input alphabet.

**Exponential time.** The class of all languages $L$ for which there are numbers $C$, $d$ with $L \in \operatorname{DTIME}(2^{C n^d + C})$ is called **$\mathsf{EXP}$**.

**Padded languages.** Let $C$, $d$ be numbers and $q(n) = C n^d + C$. For $L \subseteq A^*$ the relation
$$
\begin{aligned}
\operatorname{Pad}_q(L) = \{&(x, 1^{2^{q(|x|)}}) : \\
&x \in L\} \\
\subseteq{} &A^* \times \{1\}^*
\end{aligned}
$$
is called the **padding** of $L$ by $q$.

The following hold.

1. (Shape of the bounds) If $S$ and $T$ are polynomially bounded functions, then there are numbers $C, d \ge 1$ such that for all numbers $n$
   $$
   \begin{aligned}
   &T(n) \cdot 2^{S(n)} + T(n) \\
   &\quad \le 2^{C n^d + C}.
   \end{aligned}
   $$
2. ($\mathsf{EXP}$) Let $L \subseteq A^*$.
   - (i) The following three are equivalent. $L \in \mathsf{EXP}$. There are polynomially bounded $S$, $T$ and a machine deciding the language $L$ over $A$ in time $T(n) \cdot 2^{S(n)} + T(n)$. There are numbers $C, d \ge 1$ and a machine with $1$ tape deciding the language $L$ over $A$ in time $2^{Cn^d + C}$.
   - (ii) If $L \in \mathsf{EXP}$, then $A^* - L \in \mathsf{EXP}$. If $L_1, L_2 \in \mathsf{EXP}$, then $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{EXP}$.
   - (iii) $\mathsf{P} \subseteq \mathsf{EXP}$.
3. (Padding) Let $L \subseteq A^*$ and $q(n) = Cn^d + C$ ($C$, $d$ numbers).
   - (i) If $S$ is a function with $S(n) \le q(n)$ for all $n$ and there is a machine with $1$ tape deciding the language $L$ over $A$ in time $2^{S(n)}$, then $\operatorname{Pad}_q(L) \in \mathsf{P}$.
   - (ii) If $\operatorname{Pad}_q(L) \in \mathsf{P}$, then $L \in \mathsf{EXP}$.
   - (iii) Hence $L \in \mathsf{EXP}$ if and only if there are numbers $C$, $d$ such that $\operatorname{Pad}_q(L) \in \mathsf{P}$ for $q(n) = Cn^d + C$.
4. ($\mathsf{NP}$) $\mathsf{NP} \subseteq \mathsf{EXP}$ and $\mathsf{coNP} \subseteq \mathsf{EXP}$. Hence $\mathsf{P} \subseteq \mathsf{NP} \subseteq \mathsf{EXP}$.
:::

## 직관

숫자 네 자리로 된 자물쇠의 번호를 잊었다고 합시다. $0000$부터 $9999$까지 차례로 맞추어 보면 언젠가는 열립니다. 한 번 맞추어 보는 일은 금방이지만 번호가 만 개입니다. 자릿수가 하나 늘 때마다 할 일은 열 배가 됩니다. $\mathsf{NP}$의 문제에도 같은 방법이 있습니다. 증명서의 길이가 $p$이면 후보는 $2^p$개이고, 하나하나는 다항 시간에 확인할 수 있습니다. 그래서 모두 확인하면 지수 시간에 답을 압니다.

이 말을 그대로 기계로 옮기려면 후보를 차례로 적고 확인하는 기계를 만들고 걸음 수를 세어야 합니다. 그 대신 이 항목은 입력을 길게 만드는 방법을 씁니다. 시간은 입력의 길이에 견주어 잽니다. 입력 $x$ 뒤에 $1$을 $2^{q(|x|)}$개 붙이면 입력이 아주 길어지므로, 원래의 길이로는 지수 시간인 계산이 새 길이로는 다항 시간입니다. 자물쇠에 비유하면, 번호 만 개를 모두 적은 책을 함께 건네는 것과 같습니다. 번호를 하나씩 맞추어 보는 일이 그 책을 한 번 훑는 일이 됩니다.

이렇게 바꾸면 앞 단원에서 만든 도구를 그대로 쓸 수 있습니다. "길이가 $p$인 어떤 $y$에 대하여"는 후보가 $2^p$개라서 다항 시간의 유계 한정으로 다룰 수 없었습니다. 그러나 길이가 $2^p$인 단어가 입력에 들어 있으면 그 길이보다 작은 번호에 대한 유계 한정이 됩니다.

돌아올 때는 진짜 입력 $x$에서 $1$을 $2^{q(|x|)}$개 적는 일을 기계가 직접 해야 합니다. 이 단어는 너무 길어서 다항 시간 함수로는 얻을 수 없습니다. $1$ 하나에서 시작해 $q(|x|)$번 두 배로 만들면 됩니다. 두 배로 만드는 데 드는 걸음은 그때의 길이에 비례하므로, 모두 더해도 마지막 길이의 몇 배에 지나지 않습니다.

$\mathsf{P} \subseteq \mathsf{NP} \subseteq \mathsf{EXP}$에서 $\mathsf{P}$와 $\mathsf{NP}$가 같은지도, $\mathsf{NP}$와 $\mathsf{EXP}$가 같은지도 알려지지 않았습니다.

## 증명

:::idea
입력에 길이 $2^{q(|x|)}$인 단어를 붙이면 지수 시간의 계산과 증명서 전체에 대한 한정이 모두 다항 시간의 일이 된다. 붙인 것을 떼어 내려면 그 단어를 지수 시간에 적는 기계가 있으면 된다.
:::

:::hint
$T \le 2^T$이다.
:::

:::hint
시계가 달린 보편 함수에 붙인 단어를 시계로 준다.
:::

:::hint
길이가 $p$인 $0$, $1$의 단어는 정확히 번호가 $2^p$ 이상 $2^{p+1}$ 미만인 단어이다.
:::

:::proof
[[turing-machine|튜링 기계]]의 번호는 "TM", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA", [[clocked-universal-function|시계가 달린 보편 함수]]의 번호는 "CU"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 거듭제곱의 지수법칙과 크기는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)과 (2)이다. $n + 1 \le 2^n$인 것은 $n$에 대한 [[mathematical-induction|귀납법]]으로, $2^{n+1} = 2^n + 2^n \ge (n + 1) + 1$에서 나온다. 특히 $n \le 2^n$이다.

**(1)** $T(n) \le 2^{T(n)}$이고 $2^{S(n)} \ge 1$이므로
$$
\begin{aligned}
&T(n) 2^{S(n)} + T(n) \\
&\quad \le 2 \cdot T(n) \cdot 2^{S(n)} \\
&\quad \le 2^{1 + T(n) + S(n)}
\end{aligned}
$$
이다. TS (2)의 (i)과 (ii)에 의해 $1 + T(n) + S(n)$은 다항식으로 유계이므로, TS (2)의 (iv)의 $C, d \ge 1$이 있어 $1 + T(n) + S(n) \le Cn^d + C$이다.

**(2)** (i) 셋째이면 정의에 의해 첫째이다.

첫째라 하자. $L \subseteq A'^*$인 입력 알파벳 $A'$과 수 $C_0$, $C$, $d$가 있어, $p(n) = Cn^d + C$라 할 때 $A'$ 위의 언어 $L$을 $C_0 2^{p(n)} + C_0$ 시간 안에 결정하는 기계가 있다. TS (3)의 (ii)에 의해 $A$ 위의 언어 $L$을 $C_0 2^{p(n)} + C_0 + 2n + 3$ 시간 안에 결정하는 기계가 있다. $T(n) = C_0 + 2n + 3$, $S = p$로 두면 둘째를 얻는다.

둘째라 하자. (1)에 의해 다항식으로 유계인 $S_1$이 있어 그 기계는 $L$을 $2^{S_1(n)}$ 시간 안에 결정한다. 테이프가 $k$개라 하면 [[single-tape-simulation|테이프 하나로 흉내 내기]]의 (6)의 (i)에 의해, 테이프가 $1$개인 기계가 $L$을 $(2k + 5)(n + 2^{S_1(n)} + 1)^2$ 시간 안에 결정한다.
$$
\begin{aligned}
&n + 1 + 2^{S_1(n)} \\
&\quad \le 2^n + 2^{S_1(n)} \\
&\quad \le 2^{n + S_1(n) + 1}
\end{aligned}
$$
이므로 이 시간은 $(2k + 5) \cdot 2^{2(n + S_1(n) + 1)}$ 이하이고, 다시 (1)에 의해 어떤 $C, d \ge 1$에 대하여 $2^{Cn^d + C}$ 이하이다.

(iii) $L \subseteq A^*$이고 $L \in \mathsf{P}$이면 PF (5)의 (i)에 의해 다항식으로 유계인 $T$가 있어 $A$ 위의 언어 $L$을 $T$ 시간 안에 결정하는 기계가 있다. $S(n) = 0$으로 두면 (i)의 둘째가 성립한다.

(ii)의 첫 문장은 (i)과 TS (1)의 (ii)에서 나온다. 둘째 문장은 (3) 다음에 증명한다.

**(3)** (i) $M = (1, \Gamma, Q, q_0, \{q_+, q_-\}, \delta)$를 그 기계라 하자. $\square$와 ${\blacktriangleright}$를 그대로 두고 $\Gamma$의 다른 글자를 $0$ 이상인 서로 다른 정수로 보내는 단사 $\psi : \Gamma \to \mathbb{Z}$를 정하고 $B = \psi(A)$라 하자. $\psi$를 글자마다 하여 단어로 늘린 것도 $\psi$로 쓴다. TM (4)에 의해 $\psi$로 글자의 이름을 바꾼 기계는 $B$ 위의 언어 $\psi(L)$을 $2^{S(n)}$ 시간 안에 결정하고, $B$의 원소는 모두 $0$ 이상이다. CU (7)에 의해 $w \in \{0, 1\}^*$가 있어, 모든 $x \in A^*$와 $|z| \ge 2^{S(|x|)} + 1$인 모든 $z \in \{1\}^*$에서 $\operatorname{clock}(w, \psi(x), z) = 1$인 것은 정확히 $x \in L$일 때이다. $S(|x|) \le q(|x|)$이므로 $z = 1^{2^{q(|x|)}} 1$을 쓸 수 있다. 따라서 $(x, u) \in \operatorname{Pad}_q(L)$인 것은 정확히
$$
\begin{aligned}
&|u| = 2^{q(|x|)}\text{이고} \\
&\operatorname{clock}(w, \psi(x), u1) = 1
\end{aligned}
$$
일 때이다. BA (6)에 의해 $\operatorname{val}(1 0^{q(|x|)}) = 2^{q(|x|)}$이고 이 단어는 $1$로 시작하므로, 첫 조건은 $\operatorname{bin}(|u|) = 1 0^{q(|x|)}$과 같다. BA (3), BF (2)의 (iv), BF (1)의 (iii)에 의해 이 조건은 $\mathsf{P}$에 속한다. 둘째 조건은 BF (1)의 (iii)과 CU (4)에 의해 $\mathsf{P}$에 속한다.

(ii) $Q = \operatorname{Pad}_q(L)$이 $\mathsf{P}$에 속한다고 하자. $x \in L$인 것은 정확히 $Q(x, 1^{2^{q(|x|)}})$일 때이다. $x$에서 $\chi_Q(x, 1^{2^{q(|x|)}})$을 계산하는 프로그램을 만든다. $n = |x|$라 하자. BF (2)의 (iv)와 PF (2)에 의해, $x$에서 $1^{q(|x|)}$을 값으로 하는 함수와 $\chi_Q$에는 걸음 수가 각각 다항 상한 $P_1(n)$과 $P_2(|x| + |u|)$ 이하인 깨끗한 프로그램이 있다. 테이프를 넉넉히 두고, 테이프 $1$에 $x$, 나머지에 $\varepsilon$이 있는 더미 배치에서 다음을 차례로 한다.

- (a) 테이프 $2$에 $1^{q(n)}$을 적는다.
- (b) 테이프 $3$에 $1$을 하나 붙인다.
- (c) 테이프 $2$가 빌 때까지 마지막 글자를 지우며, 그때마다 테이프 $3$의 단어 $v$를 빈 테이프 $4$에 복사하고 테이프 $4$의 단어를 테이프 $3$으로 뒤집어 옮긴다.
- (d) $\chi_Q$의 깨끗한 프로그램을 테이프 $1$과 $3$을 입력으로 하여 실행하고, 답을 마지막 테이프에 적는다.

(a)와 (d)는 PF (3)에 의해, (b)는 BT (2)의 (ii)에 의해, (c)는 BT (6)에 의해 실행되고, BT (3)으로 잇는다. (c)의 한 바퀴는 $v \in \{1\}^*$을 $v \operatorname{rev}(v)$, 곧 $1$이 두 배인 단어로 바꾸고 테이프 $4$를 다시 비운다. BT (8)의 (iv)와 (iii)에 의해 그 걸음 수는 $(8|v| + 2) + (3|v| + 1) = 11|v| + 3$이다. $j$째 바퀴($1 \le j \le q(n)$)를 시작할 때 $|v| = 2^{j-1}$이므로, 끝날 때 테이프 $3$에는 $1^{2^{q(n)}}$이 있고 (c)의 걸음 수는
$$
\begin{aligned}
&11(2^{q(n)} - 1) + 3q(n) \\
&\quad + (q(n) + 1)
\end{aligned}
$$
이다. $q(n) = 0$이면 바퀴가 없고 걸음 수는 $1$이며 테이프 $3$에는 $1 = 1^{2^0}$이 있다.

$P_2(m) = C_2 m^{d_2} + C_2$라 하자. $2^n \ge n + 1$에서 $n + 2^{q(n)} \le (n + 1) 2^{q(n)} \le 2^{n + q(n)}$이므로 (d)의 걸음 수는
$$
\begin{aligned}
&P_2(n + 2^{q(n)}) \\
&\quad \le C_2 2^{d_2 (n + q(n))} + C_2
\end{aligned}
$$
이하이다. $S(n) = d_2(n + q(n)) + q(n)$으로 두면 $S$는 다항식으로 유계이고, (a)–(d)의 걸음 수의 합은
$$
\begin{aligned}
&(11 + C_2) 2^{S(n)} + P_1(n) \\
&\quad + 4q(n) + 3 + C_2
\end{aligned}
$$
이하이다. BT (9)의 (iii)에 의해 여기에 $n + 2$를 더한 시간 안에 $\chi_L$을 계산하는 기계가 있고, TS (1)의 (iv)에 의해 그 두 배에 $2$를 더한 시간 안에 $A$ 위의 언어 $L$을 결정하는 기계가 있다. $T(n) = 2(P_1(n) + 4q(n) + n + C_2 + 11) + 2$로 두면 이 시간은 $T(n) 2^{S(n)} + T(n)$ 이하이고 $T$는 다항식으로 유계이다. (2)의 (i)에 의해 $L \in \mathsf{EXP}$이다.

(iii) $L \in \mathsf{EXP}$이면 (2)의 (i)의 셋째에서 $S(n) = q(n) = Cn^d + C$로 두고 (i)을 쓴다. 거꾸로는 (ii)이다.

**(2)의 (ii)의 둘째 문장** $L_1, L_2 \subseteq A^*$인 입력 알파벳 $A$가 있다. (2)의 (i)에 의해 다항식으로 유계인 $S_1$, $S_2$가 있어 $A$ 위의 언어 $L_i$를 $2^{S_i(n)}$ 시간 안에 결정하는 테이프가 $1$개인 기계가 있다. TS (2)의 (ii)와 (iv)에 의해 $S_1(n) + S_2(n) \le q(n) = Cn^d + C$인 $C$, $d$가 있다. (3)의 (i)에 의해 $\operatorname{Pad}_q(L_1), \operatorname{Pad}_q(L_2) \in \mathsf{P}$이다. $\operatorname{Pad}_q(L_1 \cup L_2)$와 $\operatorname{Pad}_q(L_1 \cap L_2)$는 이 둘의 합집합과 교집합이므로 $\mathsf{P}$에 속하고, (3)의 (ii)에 의해 $L_1 \cup L_2, L_1 \cap L_2 \in \mathsf{EXP}$이다.

**(4)** $L \in \mathsf{NP}$이고 $L \subseteq A^*$라 하자. [[class-np|증명서와 NP]]의 (2)의 (i)에 의해 $R \in \mathsf{P}$와 $q(n) = Cn^d + C$가 있어, $x \in L$인 것은 정확히 $|y| = q(|x|)$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다. BA (7)에 의해 $|\operatorname{word}(j)| = q(|x|)$인 것은 정확히 $2^{q(|x|)} \le j < 2^{q(|x|) + 1}$일 때이고, 길이가 $q(|x|)$인 단어는 모두 이런 $j$의 $\operatorname{word}(j)$이다. $u = 1^{2^{q(|x|)}}$이면 이런 $j$는 $i < |u|$인 $i$로 $j = |u| + i$라 쓴 것이다. 그러므로 $(x, u) \in \operatorname{Pad}_q(L)$인 것은 정확히 다음이 성립할 때이다.
$$
\begin{aligned}
&|u| = 2^{q(|x|)}\text{이고,} \\
&R(x, \operatorname{word}(|u| + i))\text{인} \\
&i < |u| \text{가 있다.}
\end{aligned}
$$
첫 조건은 (3)의 (i)의 증명에서 본 대로 $\mathsf{P}$에 속한다. $1^i$, $x$, $u$에서 $\operatorname{word}(|u| + i)$를 얻는 함수는 BA (7)과 BF (2)의 (i)에 의해 $\mathsf{FP}$의 원소이므로, 둘째 조건은 LO (4)의 (i)에 의해 $\mathsf{P}$에 속한다. 따라서 $\operatorname{Pad}_q(L) \in \mathsf{P}$이고 (3)의 (ii)에 의해 $L \in \mathsf{EXP}$이다.

$L \in \mathsf{coNP}$이면 $A^* - L \in \mathsf{NP} \subseteq \mathsf{EXP}$인 $A$가 있고, (2)의 (ii)에 의해 $L = A^* - (A^* - L) \in \mathsf{EXP}$이다. $\mathsf{P} \subseteq \mathsf{NP}$는 [[class-np|증명서와 NP]]의 (4)이다.
:::

## 예시와 반례

:::example[두 배로 만들기의 걸음 수]
$q(n) = 3$이라 합시다. 테이프 $3$의 단어는 $1$, $11$, $1^4$, $1^8$으로 바뀝니다. 세 바퀴의 걸음 수는 $11 + 3 = 14$, $22 + 3 = 25$, $44 + 3 = 47$이고 합은 $86$입니다. 글자 셋을 지우고 다 지웠는지 보는 데 $4$걸음이 더 들어 모두 $90$걸음입니다. 증명의 식에 넣으면 $11 \cdot 7 + 9 + 4 = 90$으로 같습니다. $1$을 $8$개 적는 데 든 걸음은 $8$의 $12$배를 넘지 않습니다.
:::

:::example[증명서를 모두 확인하기]
$q(|x|) = 2$이면 $u = 1^4$이고, 번호 $j = 4, 5, 6, 7$의 단어는 $00, 01, 10, 11$입니다. 이진 표기 $100, 101, 110, 111$에서 첫 글자 $1$을 지운 것입니다. $x \in L$인지 알려면 $R(x, 00)$, $R(x, 01)$, $R(x, 10)$, $R(x, 11)$을 차례로 봅니다. $q(|x|) = 0$이면 번호는 $1$ 하나이고 단어는 $\varepsilon$뿐입니다.
:::

:::counterexample[채우지 않은 단어를 받아들이면]
$\operatorname{Pad}_q(L)$의 정의에서 길이의 조건을 빼고 $\{(x, u) : x \in L\}$을 생각하면 채운 효과가 없습니다. $u = \varepsilon$이면 입력은 $x$뿐이므로, 이 관계가 $\mathsf{P}$에 속하면 $L$ 자신이 $\mathsf{P}$에 속합니다. $u$가 길다는 것이 보장되어야 $|u|$만큼의 시간을 쓸 수 있습니다.
:::

:::counterexample[지수의 상수는 무시할 수 없다]
$\operatorname{DTIME}(T)$의 정의에서 $T$의 상수배는 상관이 없었지만, 지수에 있는 상수는 다릅니다. $2^{2n} = 2^n \cdot 2^n$은 $2^n$의 상수배 이하가 아닙니다. $2^{2n} \le D \cdot 2^n + D$이면 $2^n \le 2D$여야 하는데, $n = 2D$이면 $2^n \ge n + 1 > 2D$입니다. $\mathsf{EXP}$를 정의할 때 $2^n$ 하나가 아니라 $2^{Cn^d + C}$ 전부를 쓰는 까닭의 하나입니다. 그래야 (1)처럼 다항식을 곱하고 제곱을 해도 같은 모양에 머뭅니다.
:::

## 확인 질문

:::check[NP 의 언어를 지수 시간에 결정하는 것보다 빨리 결정할 수 없다는 뜻일까요?]
아닙니다. (4)는 지수 시간이면 충분하다는 말이고, 그만큼 필요하다는 말이 아닙니다. $\mathsf{P}$의 언어는 $\mathsf{NP}$에 속하지만 다항 시간에 결정됩니다. $\mathsf{NP}$의 모든 언어가 그런지는 알려지지 않았습니다.
:::

:::check[EXP 의 정의에서 L 의 알파벳을 바꾸면 모임이 달라질까요?]
달라지지 않습니다. (2)의 (i)은 $L \subseteq A^*$인 어느 $A$에 대해서도 성립합니다. 알파벳을 바꾸는 데 드는 $2n + 3$걸음은 (1)에 의해 지수의 상수 $C$, $d$를 키우면 그 안에 들어갑니다.
:::
