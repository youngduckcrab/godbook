---
title: 불 회로
title_en: Boolean Circuits
aliases: [회로, 논리 회로, 회로의 크기, 회로의 부호, 회로의 값 구하기, Boolean circuit, circuit size, straight-line program, circuit evaluation]
kind: definition
field: computer-science
msc: ["68Q06", "94C11"]
level: undergrad
summary: 상수, 부정, 논리곱, 논리합 게이트를 차례로 적은 유한한 목록을 불 회로라 하고 게이트의 개수를 크기라 한다. 회로를 이어 붙이거나 입력에 상수를 넣을 때 크기가 얼마나 늘어나는지 세고, 0 과 1 의 단어에 대한 모든 함수를 계산하는 회로의 크기에 상한을 준다. 회로를 단어로 적으면 주어진 입력에서 회로의 값을 구하는 일은 다항 시간에 된다.
requires: [formal-language, string-of-symbols, turing-machine, time-and-space-of-a-turing-machine, polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-list-operations, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: barak-introduction-tcs
    loc: "lec_03_computation.md:238–265 (#XORfromAONalg, #alganalaysis), 419–430 (#allequalex), 453 (#booleancircdef), 475 (#circuitcomputedef), 569 (#AONcircdef), 627 (#slcircuitequivthm); lec_03a_computing_every_function.md:391 (#lookup-thm), 430 (#lookup-rec-lem), 484 (#circuit-univ-thm); lec_04_code_and_data.md:275 (#nandtuplesdef); lec_11_running_time.md:976 (#evalnandcircuit)"
    checked: original
    note: "출처는 불 회로를 꼭짓점에 이름을 붙인 유향 비순환 그래프로 정의하고, 줄을 차례로 적은 프로그램으로도 같은 함수를 같은 크기로 계산한다는 것을 정리로 둔다. 이 항목은 처음부터 게이트를 차례로 적은 열로 정의한다. 출처는 입력과 출력이 하나 이상이고 출력이 게이트이며 상수 게이트가 없다고 하지만, 이 항목은 입력이 없는 회로, 입력을 그대로 내보내는 출력, 상수 게이트를 허용한다. 크기를 게이트의 개수로 재는 것은 같다. (4)의 재귀는 출처의 LOOKUP 의 재귀와 같은 생각이고 상수는 다르다. (6)은 출처에서 NAND 만 쓰는 프로그램에 대한 연습문제이다. 입력과 줄에 번호를 붙여 세 수의 목록으로 프로그램을 적는 #nandtuplesdef 는 (5)의 부호와 같은 생각이다. 예시 '두 입력이 다른지 묻는 회로'는 #XORfromAONalg 의 네 게이트와 같은 회로이다. 확인 질문 '입력 $n \\ge 1$개가 모두 $1$인지 묻는 함수를 (4)보다 훨씬 작은 회로로 계산할 수 있나요?'는 #allequalex 의 풀이가 네 글자가 모두 1 인지를 AND 셋으로 묻는 것과 같은 발상이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Circuit/Boolean/Encoding.lean:355 (Circuit.code), 367 (ofCode_code), 404 (code_injective), 408 (length_code_fst); Complexity/Computability/Circuit/Synthesis.lean:51 (Synthesis.circuit); Complexity/Computability/Circuit/Boolean/Substitution.lean:124 (complexity_substitute_le); Complexity/Computability/Circuit/Boolean/EvaluationTime.lean:85 (evalCode), 174 (evalCode_code), 275 (computableInPolyTime_evalCircuit)"
    checked: original
    note: "출처도 입력과 게이트에 이어지는 번호를 붙이고, 게이트의 목록과 출력 번호의 목록을 회로의 부호로 삼는다. 이어 붙이면 뒤 회로의 게이트 수만큼 늘어난다는 것과 상수를 넣는 데 게이트가 둘 이하로 든다는 것도 있다. 출처의 번호는 0 부터 시작하고, 이 항목의 번호는 1 부터 시작하며 부호에서 1 의 줄로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이고, 글자 $\# = 2$, $\mathtt{,} = 3$, $\mathtt{;} = 4$, $\mathtt{+} = 5$, $\mathtt{-} = 6$과 $X^k$, 단어 $w$의 $i$번째 글자 $w(i)$는 [[turing-machine|튜링 기계]]의 것이다. 단어와 언어는 [[formal-language|언어와 언어의 연산]], 앞부분은 [[string-of-symbols|기호열]]의 것이다. $\{0, 1\}^n$은 $0$, $1$로 된 길이 $n$인 단어 전체의 집합이다. $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 목록 $[\dots]_c$는 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]], $2^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

**게이트.** $i, j \ge 1$이 정수일 때 다음 단어를 **게이트**(gate)라 하고, 오른쪽과 같이 줄여 쓴다.

| 이름 | 단어 | 줄인 꼴 |
|---|---|---|
| 상수 게이트 | $0$, $1$ | $0$, $1$ |
| NOT 게이트 | $\mathtt{-}1^i$ | $\neg i$ |
| AND 게이트 | $\#1^i\mathtt{,}1^j$ | $i \wedge j$ |
| OR 게이트 | $\mathtt{+}1^i\mathtt{,}1^j$ | $i \vee j$ |

$i$, $j$를 게이트가 읽는 **번호**라 한다. $i = j$여도 된다. 수 $p$에 대하여, 읽는 번호가 모두 $p$ 이하인 게이트 전체의 집합을 $\mathcal{G}_p$라 한다. $\mathcal{G}_0 = \{0, 1\}$이다. 길이가 $p$ 이상인 단어 $v \in \{0, 1\}^*$에서 $g \in \mathcal{G}_p$의 값 $g[v] \in \{0, 1\}$을 다음과 같이 정한다.
- 상수 게이트의 값은 그 상수이다.
- $(\neg i)[v]$는 $v(i) = 0$이면 $1$, 아니면 $0$이다.
- $(i \wedge j)[v]$는 $v(i) = v(j) = 1$이면 $1$, 아니면 $0$이다.
- $(i \vee j)[v]$는 $v(i) = 1$이거나 $v(j) = 1$이면 $1$, 아니면 $0$이다.

**불 회로.** $n, s \ge 0$, $m \ge 1$이 정수라 하자. 입력이 $n$개, 게이트가 $s$개, 출력이 $m$개인 **불 회로**(Boolean circuit), 줄여서 **회로**는 묶음
$$
C = \bigl(n, (g_1, \dots, g_s), (o_1, \dots, o_m)\bigr)
$$
으로서, $1 \le t \le s$에서 $g_t \in \mathcal{G}_{n+t-1}$이고 $1 \le j \le m$에서 $o_j \in \{1, \dots, n + s\}$인 것이다. $1, \dots, n$을 **입력**의 번호, $n + t$를 게이트 $g_t$의 번호, $o_j$를 **출력**의 번호라 한다. 곧 게이트는 입력과 자기보다 앞에 있는 게이트만 읽는다. $s$를 $C$의 **크기**(size)라 한다. 입력은 크기에 세지 않는다.

$n = 0$이어도 되고 $s = 0$이어도 된다. 다만 출력의 번호가 있어야 하므로 $n + s \ge 1$이다. 출력의 번호는 입력의 번호여도 되고, 서로 같아도 된다.

**값.** $x \in \{0, 1\}^n$이라 하자. $v_0 = x$로 두고 $1 \le t \le s$에서 차례로 $v_t = v_{t-1}\, g_t[v_{t-1}]$로 둔다. $|v_t| = n + t$이다. $V_C(x) = v_s \in \{0, 1\}^{n+s}$라 하고, $V_C(x)$의 $i$번째 글자를 $x$에서 **번호 $i$의 값**이라 한다. $C$의 **출력**은
$$
\begin{aligned}
C(x) = {}&V_C(x)(o_1) \cdots V_C(x)(o_m) \\
&\in \{0, 1\}^m
\end{aligned}
$$
이다. 모든 $x \in \{0, 1\}^n$에서 $C(x) = f(x)$이면 $C$가 함수 $f : \{0, 1\}^n \to \{0, 1\}^m$을 **계산한다**고 한다. $L \subseteq \{0, 1\}^*$이고 $C$의 출력이 $1$개이며 모든 $x \in \{0, 1\}^n$에서 $C(x) = 1$인 것이 정확히 $x \in L$일 때이면, $C$가 **$L$의 길이 $n$인 부분**을 계산한다고 한다.

**부호.** $Q = \{0, 1, 2, 3, 4, 5, 6\}$이라 하자. $0$, $1$과 위에 적은 다섯 글자로 된 입력 알파벳이다. 위의 회로 $C$에 대하여 $Q$ 위의 단어
$$
\begin{aligned}
\langle C \rangle = [&1^n, g_1, \dots, g_s, \\
&[1^{o_1}, \dots, 1^{o_m}]_{\mathtt{,}}\,]_{\mathtt{;}}
\end{aligned}
$$
를 $C$의 **부호**(code)라 한다. $s + 2$개의 항을 $\mathtt{;}$으로 끝맺은 목록이다.

다음이 성립한다. (1)–(3)에서 $C$는 위의 회로이다.

1. (값을 정하는 식) $x \in \{0, 1\}^n$, $v \in \{0, 1\}^{n+s}$라 하자. $v = V_C(x)$인 것은 정확히, $1 \le i \le n$에서 $v(i) = x(i)$이고 $1 \le t \le s$에서 $v(n + t) = g_t[v]$일 때이다.
2. (크기 늘리기) $s' \ge s$이면, 입력이 $n$개이고 크기가 정확히 $s'$이며 모든 $x \in \{0, 1\}^n$에서 출력이 $C(x)$인 회로가 있다.
3. (이어 붙이기) $D = (k, (h_1, \dots, h_r), (q_1, \dots, q_l))$도 회로라 하자.
   - (i) $1 \le i \le k$마다 $C$의 번호 $\rho(i) \in \{1, \dots, n + s\}$를 정하고, $1 \le t \le r$에서 $\rho(k + t) = n + s + t$로 둔다. $h_t$가 읽는 번호 $i$를 모두 $\rho(i)$로 바꾼 게이트를 $\rho(h_t)$라 하면
     $$
     \begin{aligned}
     &C \ast_\rho D = \\
     &\ \ \bigl(n, (g_1, \dots, g_s, \\
     &\qquad \rho(h_1), \dots, \rho(h_r)), \\
     &\quad (\rho(q_1), \dots, \rho(q_l))\bigr)
     \end{aligned}
     $$
     는 크기가 $s + r$인 회로이다. $x \in \{0, 1\}^n$이고 $y \in \{0, 1\}^k$의 $i$번째 글자가 $x$에서 $C$의 번호 $\rho(i)$의 값이면, $x$에서 $C \ast_\rho D$의 번호 $i \le n + s$의 값은 $C$의 번호 $i$의 값과 같고, 번호 $\rho(i)$($1 \le i \le k + r$)의 값은 $y$에서 $D$의 번호 $i$의 값과 같다. 따라서 출력은 $D(y)$이다.
   - (ii) (합성) $m = k$이면 모든 $x \in \{0, 1\}^n$에서 출력이 $D(C(x))$인, 입력이 $n$개이고 크기가 $s + r$인 회로가 있다.
   - (iii) (나란히) $k = n$이면 모든 $x \in \{0, 1\}^n$에서 출력이 $C(x)D(x)$인, 입력이 $n$개이고 크기가 $s + r$인 회로가 있다.
   - (iv) (입력 바꾸기) $n' \ge 0$이고, $1 \le i \le k$마다 $y_i$가 상수 $0$, 상수 $1$, 입력 $x(1), \dots, x(n')$ 가운데 어느 것인지 정해져 있다고 하자. 모든 $x \in \{0, 1\}^{n'}$에서 출력이 $D(y_1 \cdots y_k)$인, 입력이 $n'$개인 회로로서 크기가 $r + 2$인 것이 있다. 상수인 $y_i$가 없으면 크기가 $r$인 것이 있다.
4. (모든 함수) $k \ge 0$, $m \ge 1$이고 $f : \{0, 1\}^k \to \{0, 1\}^m$이 함수이면, $f$를 계산하는 크기 $m(5 \cdot 2^k - 4)$인 회로가 있다.
5. (부호)
   - (i) $\langle C \rangle = \langle C' \rangle$이면 $C = C'$이다. 또
     $$
     \begin{aligned}
     &n + 2s + 2m + 2 \\
     &\quad \le |\langle C \rangle| \\
     &\quad \le (s + m + 1) \\
     &\qquad \cdot (2(n + s) + 1)
     \end{aligned}
     $$
     이다.
   - (ii) 회로의 부호 전체의 언어는 $\mathsf{P}$에 속한다. 회로의 부호 $\langle C \rangle$에서 값이 $1^n$, $1^s$, $1^m$이고 그 밖의 $e \in Q^*$에서 값이 $\varepsilon$인 세 함수는 $\mathsf{FP}$의 원소이다.
6. (회로의 값 구하기) $e \in Q^*$, $x \in \{0, 1\}^*$라 하자.
   - (i) $e$가 입력이 $|x|$개인 회로 $C$의 부호이면 값이 $V_C(x)$이고 아니면 $\varepsilon$인 함수, 같은 때 값이 $C(x)$이고 아니면 $\varepsilon$인 함수 $\operatorname{eval}(e, x)$는 $\mathsf{FP}$의 원소이다.
   - (ii) "$e$가 입력이 $|x|$개이고 출력이 $1$개인 회로 $C$의 부호이고 $C(x) = 1$이다"는 $\mathsf{P}$에 속하는 관계이다.
:::

:::english
Numbers and input alphabets are as in "time and space of a Turing machine"; the letters $\# = 2$, $\mathtt{,} = 3$, $\mathtt{;} = 4$, $\mathtt{+} = 5$, $\mathtt{-} = 6$, the notation $X^k$ and the $i$-th letter $w(i)$ of a word $w$ are as in "Turing machine". Words and languages are as in "languages and operations on languages", prefixes as in "strings of symbols". $\{0, 1\}^n$ is the set of all words of length $n$ in $0$, $1$. $\mathsf{FP}$ and $\mathsf{P}$ are as in "polynomial-time functions", lists $[\dots]_c$ as in "polynomial-time operations on lists", and $2^k$ as in "prime powers and their divisors".

**Gates.** For integers $i, j \ge 1$ the following words are called **gates** and are abbreviated as on the right.

| Name | Word | Abbreviation |
|---|---|---|
| constant gates | $0$, $1$ | $0$, $1$ |
| NOT gate | $\mathtt{-}1^i$ | $\neg i$ |
| AND gate | $\#1^i\mathtt{,}1^j$ | $i \wedge j$ |
| OR gate | $\mathtt{+}1^i\mathtt{,}1^j$ | $i \vee j$ |

$i$, $j$ are the **numbers** read by the gate. $i = j$ is allowed. For a number $p$, let $\mathcal{G}_p$ be the set of all gates reading only numbers at most $p$. $\mathcal{G}_0 = \{0, 1\}$. For a word $v \in \{0, 1\}^*$ of length at least $p$, the value $g[v] \in \{0, 1\}$ of $g \in \mathcal{G}_p$ is defined as follows.
- The value of a constant gate is that constant.
- $(\neg i)[v]$ is $1$ if $v(i) = 0$, and $0$ otherwise.
- $(i \wedge j)[v]$ is $1$ if $v(i) = v(j) = 1$, and $0$ otherwise.
- $(i \vee j)[v]$ is $1$ if $v(i) = 1$ or $v(j) = 1$, and $0$ otherwise.

**Boolean circuits.** Let $n, s \ge 0$, $m \ge 1$ be integers. A **Boolean circuit**, or **circuit** for short, with $n$ inputs, $s$ gates and $m$ outputs is a tuple
$$
C = \bigl(n, (g_1, \dots, g_s), (o_1, \dots, o_m)\bigr)
$$
with $g_t \in \mathcal{G}_{n+t-1}$ for $1 \le t \le s$ and $o_j \in \{1, \dots, n + s\}$ for $1 \le j \le m$. $1, \dots, n$ are the numbers of the **inputs**, $n + t$ is the number of the gate $g_t$, and the $o_j$ are the numbers of the **outputs**. That is, a gate reads only inputs and gates before it. $s$ is called the **size** of $C$. Inputs are not counted in the size.

$n = 0$ is allowed and $s = 0$ is allowed. Since there must be a number for the output, however, $n + s \ge 1$. The number of an output may be the number of an input, and numbers of outputs may coincide.

**Values.** Let $x \in \{0, 1\}^n$. Put $v_0 = x$ and successively $v_t = v_{t-1}\, g_t[v_{t-1}]$ for $1 \le t \le s$. Then $|v_t| = n + t$. Put $V_C(x) = v_s \in \{0, 1\}^{n+s}$; the $i$-th letter of $V_C(x)$ is called the **value of number $i$** at $x$. The **output** of $C$ is
$$
\begin{aligned}
C(x) = {}&V_C(x)(o_1) \cdots V_C(x)(o_m) \\
&\in \{0, 1\}^m.
\end{aligned}
$$
If $C(x) = f(x)$ for all $x \in \{0, 1\}^n$, we say that $C$ **computes** the function $f : \{0, 1\}^n \to \{0, 1\}^m$. If $L \subseteq \{0, 1\}^*$, $C$ has $1$ output, and for all $x \in \{0, 1\}^n$ we have $C(x) = 1$ exactly when $x \in L$, we say that $C$ computes the **part of $L$ of length $n$**.

**Codes.** Let $Q = \{0, 1, 2, 3, 4, 5, 6\}$. This is the input alphabet consisting of $0$, $1$ and the five letters listed above. For the circuit $C$ above, the word
$$
\begin{aligned}
\langle C \rangle = [&1^n, g_1, \dots, g_s, \\
&[1^{o_1}, \dots, 1^{o_m}]_{\mathtt{,}}\,]_{\mathtt{;}}
\end{aligned}
$$
over $Q$ is called the **code** of $C$. It is a list of $s + 2$ items terminated by $\mathtt{;}$.

The following hold. In (1)–(3), $C$ is the circuit above.

1. (Equations for the values) Let $x \in \{0, 1\}^n$, $v \in \{0, 1\}^{n+s}$. Then $v = V_C(x)$ exactly when $v(i) = x(i)$ for $1 \le i \le n$ and $v(n + t) = g_t[v]$ for $1 \le t \le s$.
2. (Enlarging the size) If $s' \ge s$, there is a circuit with $n$ inputs, of size exactly $s'$, whose output is $C(x)$ for all $x \in \{0, 1\}^n$.
3. (Gluing) Let $D = (k, (h_1, \dots, h_r), (q_1, \dots, q_l))$ be a circuit as well.
   - (i) For each $1 \le i \le k$ choose a number $\rho(i) \in \{1, \dots, n + s\}$ of $C$, and put $\rho(k + t) = n + s + t$ for $1 \le t \le r$. Let $\rho(h_t)$ be the gate obtained from $h_t$ by replacing every number $i$ it reads by $\rho(i)$. Then
     $$
     \begin{aligned}
     &C \ast_\rho D = \\
     &\ \ \bigl(n, (g_1, \dots, g_s, \\
     &\qquad \rho(h_1), \dots, \rho(h_r)), \\
     &\quad (\rho(q_1), \dots, \rho(q_l))\bigr)
     \end{aligned}
     $$
     is a circuit of size $s + r$. If $x \in \{0, 1\}^n$ and the $i$-th letter of $y \in \{0, 1\}^k$ is the value of number $\rho(i)$ of $C$ at $x$, then the value of number $i \le n + s$ of $C \ast_\rho D$ at $x$ equals the value of number $i$ of $C$, and the value of number $\rho(i)$ ($1 \le i \le k + r$) equals the value of number $i$ of $D$ at $y$. Hence the output is $D(y)$.
   - (ii) (Composition) If $m = k$, there is a circuit with $n$ inputs, of size $s + r$, whose output is $D(C(x))$ for all $x \in \{0, 1\}^n$.
   - (iii) (Side by side) If $k = n$, there is a circuit with $n$ inputs, of size $s + r$, whose output is $C(x)D(x)$ for all $x \in \{0, 1\}^n$.
   - (iv) (Replacing inputs) Let $n' \ge 0$, and for each $1 \le i \le k$ let it be fixed which of the constant $0$, the constant $1$ and the inputs $x(1), \dots, x(n')$ is meant by $y_i$. Then there is a circuit with $n'$ inputs, of size $r + 2$, whose output is $D(y_1 \cdots y_k)$ for all $x \in \{0, 1\}^{n'}$. If no $y_i$ is a constant, there is one of size $r$.
4. (All functions) If $k \ge 0$, $m \ge 1$ and $f : \{0, 1\}^k \to \{0, 1\}^m$ is a function, there is a circuit of size $m(5 \cdot 2^k - 4)$ computing $f$.
5. (Codes)
   - (i) If $\langle C \rangle = \langle C' \rangle$, then $C = C'$. Moreover
     $$
     \begin{aligned}
     &n + 2s + 2m + 2 \\
     &\quad \le |\langle C \rangle| \\
     &\quad \le (s + m + 1) \\
     &\qquad \cdot (2(n + s) + 1).
     \end{aligned}
     $$
   - (ii) The language of all codes of circuits is in $\mathsf{P}$. The three functions with values $1^n$, $1^s$, $1^m$ at the code $\langle C \rangle$ of a circuit and with value $\varepsilon$ at all other $e \in Q^*$ are in $\mathsf{FP}$.
6. (Evaluating circuits) Let $e \in Q^*$, $x \in \{0, 1\}^*$.
   - (i) The function whose value is $V_C(x)$ if $e$ is the code of a circuit $C$ with $|x|$ inputs and $\varepsilon$ otherwise, and the function $\operatorname{eval}(e, x)$ whose value is $C(x)$ in the same case and $\varepsilon$ otherwise, are in $\mathsf{FP}$.
   - (ii) "$e$ is the code of a circuit $C$ with $|x|$ inputs and $1$ output, and $C(x) = 1$" is a relation in $\mathsf{P}$.
:::

## 직관

요리법을 떠올려 봅시다. 재료가 적혀 있고, 그 아래에 "1번과 2번을 섞는다", "4번을 뒤집는다"처럼 한 줄에 한 가지 일이 적혀 있습니다. 각 줄은 재료나 앞줄에서 만든 것만 쓰고, 끝에 어느 줄의 결과를 상에 올릴지 적습니다. 불 회로는 재료가 $0$과 $1$이고 할 수 있는 일이 부정, 논리곱, 논리합, 그리고 상수를 꺼내는 것뿐인 요리법입니다. 회로의 크기는 줄의 수입니다.

튜링 기계와 다른 점이 둘 있습니다. 회로에는 되풀이가 없습니다. 게이트마다 값이 한 번 정해지고 끝납니다. 또 회로 하나는 길이가 $n$으로 정해진 입력만 받습니다. 그래서 언어를 회로로 다루려면 길이마다 회로를 하나씩 준비해야 하고, 정의에서도 "$L$의 길이 $n$인 부분"이라고 말합니다.

한 번 만든 값은 여러 번 읽을 수 있습니다. 게이트의 번호가 그 값의 이름이기 때문입니다. (3)의 이어 붙이기도 번호로 합니다. 뒤에 붙는 회로의 입력을 앞 회로의 번호로 바꾸어 적으면 되고, 게이트의 수는 그냥 더해집니다. 상수를 넣을 때에는 상수 게이트 두 개를 앞에 한 번만 두면 됩니다. 입력 몇 개에 상수를 넣더라도 늘어나는 게이트는 두 개입니다.

(4)는 $0$과 $1$에 대한 함수라면 무엇이든 회로가 계산한다는 뜻입니다. 마지막 입력이 $1$일 때의 함수와 $0$일 때의 함수를 각각 만들고 둘 가운데 하나를 고릅니다. 입력이 하나 늘 때마다 크기가 두 배쯤 되므로 상한은 $2^k$에 비례합니다.

(6)은 회로를 자료로 보는 관점입니다. 회로를 단어로 적어 두면 그 값을 구하는 일은 줄을 차례로 따라가는 것이고, 줄의 수가 부호의 길이보다 작으므로 다항 시간에 끝납니다. 회로의 크기가 $2^n$만큼 커도 이 말은 맞습니다. 시간을 $n$이 아니라 부호의 길이로 재기 때문입니다.

## 성질의 증명

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|단어에 대한 유계 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO"를 붙여 인용한다. 이미 $\mathsf{FP}$의 원소이거나 $\mathsf{P}$에 속한다고 보인 것을 합성하고 경우를 나누고 논리 연산으로 잇는 것은 CL (1)–(4)에 의하며, 이것을 다시 적지 않는다. 정수의 부등식은 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다.

정의에서 바로 나오는 것 하나를 먼저 적는다. $g \in \mathcal{G}_p$이고 $v$, $w$가 길이가 $p$ 이상이며 처음 $p$글자가 같은 단어이면 $g[v] = g[w]$이다. 값이 $g$가 읽는 번호의 글자만으로 정해지기 때문이다. 이것을 $(\ast)$라 한다.

**(1)** $v = V_C(x)$라 하자. $v_0, v_1, \dots, v_s$는 차례로 다음 것의 앞부분이므로 모두 $v$의 앞부분이다. 따라서 $1 \le i \le n$에서 $v(i) = x(i)$이고, $v(n + t)$는 $v_t$의 마지막 글자 $g_t[v_{t-1}]$이다. $g_t \in \mathcal{G}_{n+t-1}$이고 $|v_{t-1}| = n + t - 1$이므로 $(\ast)$에 의해 이것은 $g_t[v]$이다.

거꾸로 $v$가 두 조건을 만족한다고 하자. $v$의 처음 $n + t$글자가 $v_t$임을 $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $t = 0$이면 첫 조건이다. $t \ge 1$이고 처음 $n + t - 1$글자가 $v_{t-1}$이면, $(\ast)$에 의해 $v(n + t) = g_t[v] = g_t[v_{t-1}]$이므로 처음 $n + t$글자는 $v_t$이다. $t = s$에서 $v = v_s = V_C(x)$이다.

**(2)** $C$의 게이트의 열 끝에 상수 게이트 $0$을 $s' - s$개 붙이고 출력의 번호를 그대로 둔 회로를 $C'$이라 하자. 상수 게이트는 모든 $\mathcal{G}_p$의 원소이므로 $C'$은 회로이다. 값의 정의에서 $V_{C'}(x)$는 $V_C(x)$ 뒤에 $0$을 $s' - s$개 붙인 단어이다. 출력의 번호가 $n + s$ 이하이므로 $C'(x) = C(x)$이다.

**(3)** (i) $h_t \in \mathcal{G}_{k+t-1}$이고, $1 \le i \le k + t - 1$이면 $i \le k$일 때 $\rho(i) \le n + s$, $i > k$일 때 $\rho(i) = n + s + (i - k) \le n + s + t - 1$이다. 따라서 $\rho(h_t) \in \mathcal{G}_{n+s+t-1}$이다. $\rho$의 값은 $1$ 이상 $n + s + r$ 이하이므로 $C \ast_\rho D$는 회로이고 크기는 $s + r$이다.

$v = V_C(x)$, $u = V_D(y)$라 하고, $v$ 뒤에 $u$의 마지막 $r$글자를 붙인 단어를 $w$라 하자. $|w| = n + s + r$이다. $1 \le i \le k + r$이면 $w(\rho(i)) = u(i)$이다. $i \le k$이면 $w(\rho(i)) = v(\rho(i)) = y(i) = u(i)$이고, $i = k + t$이면 $w(n + s + t)$는 $u$의 마지막 $r$글자 가운데 $t$번째이므로 $u(k + t)$이다. 이제 (1)로 $w = V_{C \ast_\rho D}(x)$임을 보인다. $w$의 처음 $n + s$글자는 $v$이므로 (1)과 $(\ast)$에 의해 처음 $n$글자는 $x$이고 $1 \le t \le s$에서 $w(n + t) = g_t[v] = g_t[w]$이다. $1 \le t \le r$에서, $\rho(h_t)$가 $w$에서 읽는 글자는 $h_t$가 $u$에서 읽는 글자와 같으므로
$$
\begin{aligned}
\rho(h_t)[w] &= h_t[u] = u(k + t) \\
&= w(n + s + t)
\end{aligned}
$$
이다. 따라서 $w = V_{C \ast_\rho D}(x)$이고, 번호의 값에 대한 두 주장은 $w$의 처음 $n + s$글자가 $v$라는 것과 $w(\rho(i)) = u(i)$이다. 출력의 $j$번째 글자는 $w(\rho(q_j)) = u(q_j)$이므로 출력은 $D(y)$이다.

(ii) $1 \le i \le k$에서 $\rho(i) = o_i$로 두면 (i)의 $y$는 $C(x)$이다.

(iii) $1 \le i \le k = n$에서 $\rho(i) = i$로 두면 (i)의 $y$는 $x$이다. $C \ast_\rho D$의 출력의 번호를 $o_1, \dots, o_m, \rho(q_1), \dots, \rho(q_l)$로 바꾼 것도 회로이고, 게이트가 같으므로 번호의 값도 같다. (i)에 의해 그 출력은 $C(x) D(x)$이다.

(iv) $E = (n', (0, 1), (1))$은 크기가 $2$인 회로이고, 번호 $n' + 1$의 값은 $0$, 번호 $n' + 2$의 값은 $1$이다. $y_i$가 상수 $0$이면 $\rho(i) = n' + 1$, 상수 $1$이면 $\rho(i) = n' + 2$, $x(j)$이면 $\rho(i) = j$로 둔다. (i)에 의해 $E \ast_\rho D$가 구하는 크기 $2 + r$인 회로이다. 상수인 $y_i$가 없다고 하자. $n' \ge 1$이면 $E$ 대신 게이트가 없는 회로 $(n', (), (1))$을 쓴다. $n' = 0$이면 $x(1), \dots, x(n')$이 하나도 없으므로 $k = 0$이고, $D$ 자신이 구하는 회로이다.

**(4)** 먼저 $m = 1$일 때를 $k$에 대한 귀납법으로 보인다. $k = 0$이면 $5 \cdot 2^0 - 4 = 1$이고, $b = f(\varepsilon)$일 때 $(0, (b), (1))$이 $f$를 계산한다.

$k \ge 0$에서 성립한다고 하고 $f : \{0, 1\}^{k+1} \to \{0, 1\}$이라 하자. $b \in \{0, 1\}$에서 $f_b(x) = f(xb)$로 정한 함수 $f_b : \{0, 1\}^k \to \{0, 1\}$을 계산하는 크기 $M = 5 \cdot 2^k - 4$인 회로가 있다. 상수가 없는 (3)의 (iv)에 의해, $z \in \{0, 1\}^{k+1}$에서 처음 $k$글자에 대한 $f_b$의 값을 출력하는 크기 $M$인 회로가 있다. $b = 0$과 $b = 1$의 두 회로를 (3)의 (iii)으로 나란히 두면 크기가 $2M$이고 출력이 둘인 회로가 된다. 출력의 번호를 차례로 $a_0$, $a_1$이라 하고 $N = k + 1 + 2M$이라 하자. 게이트의 열 끝에 다음 네 게이트를 붙이고, 출력의 번호를 $N + 4$ 하나로 둔다.
$$
\begin{aligned}
&\neg (k + 1), \\
&(k + 1) \wedge a_1, \\
&(N + 1) \wedge a_0, \\
&(N + 2) \vee (N + 3)
\end{aligned}
$$
(1)과 $(\ast)$에 의해 앞에 있는 번호의 값은 그대로이다. $z = x1$이면 네 값은 차례로 $0$, $f_1(x)$, $0$, $f_1(x)$이고, $z = x0$이면 $1$, $0$, $f_0(x)$, $f_0(x)$이다. 어느 경우에나 출력은 $f(z)$이다. 크기는
$$
\begin{aligned}
2M + 4 &= 2(5 \cdot 2^k - 4) + 4 \\
&= 5 \cdot 2^{k+1} - 4
\end{aligned}
$$
이다.

$m \ge 1$일 때는 $f(x)$의 $j$번째 글자를 값으로 하는 함수를 계산하는 크기 $5 \cdot 2^k - 4$인 회로를 $1 \le j \le m$에서 하나씩 얻고, (3)의 (iii)을 $m - 1$번 써서 차례로 나란히 둔다.

**(5)** (i) 게이트의 단어와 $1$의 줄과 $[1^{o_1}, \dots, 1^{o_m}]_{\mathtt{,}}$에는 $\mathtt{;}$이 나오지 않는다. LO (1)의 (i)에 의해 $\langle C \rangle$의 항은 하나로 정해지고, 첫 항이 $n$을, 가운데의 항들이 $s$와 $g_1, \dots, g_s$를, 마지막 항의 항들이 다시 LO (1)의 (i)에 의해 $m$과 $o_1, \dots, o_m$을 정한다.

$N = n + s$라 하면 $N \ge 1$이다. 목록의 길이는 항마다 길이에 $1$을 더한 것의 합이다. 첫 항에서 $n + 1 \le 2N + 1$이다. $g_t$는 읽는 번호가 $N - 1$ 이하이므로 단어의 길이가 $1$ 이상 $2(N - 1) + 2 = 2N$ 이하이고, 더하는 수는 $2$ 이상 $2N + 1$ 이하이다. 마지막 항의 길이는 $o_1 + \cdots + o_m + m$으로 $2m$ 이상 $m(N + 1)$ 이하이다. 여기에 $1$을 더하면 $2m + 1$ 이상이고, $mN \ge 1$이므로 $m(N + 1) + 1 \le m(2N + 1)$ 이하이다. 모두 더하면
$$
\begin{aligned}
&(n + 1) + 2s + (2m + 1) \\
&\quad \le |\langle C \rangle| \\
&\quad \le (1 + s + m)(2N + 1)
\end{aligned}
$$
이다.

(ii) 단어 $u$가 $\{1\}^*$의 원소인 것은 $u = 1^{|u|}$인 것과 같으므로 BF (2)의 (i)에 의해 $\mathsf{P}$에 속하는 조건이다. $w \in Q^*$, $u \in \{1\}^*$에 대하여 $w \in \mathcal{G}_{|u|}$라는 관계 $G(w, u)$가 $\mathsf{P}$에 속함을 보인다. $w$에서 첫 글자를 지운 단어를 $w'$이라 하고 $\lambda = \operatorname{before}_{\mathtt{,}}(w')$, $\mu = \operatorname{after}_{\mathtt{,}}(w')$이라 하자. BF (1)의 (ii)와 CL (7)에 의해 $\lambda$, $\mu$는 $w$의 $\mathsf{FP}$에 속하는 함수이다. "$\lambda \in \{1\}^*$이고 $1 \le |\lambda| \le |u|$이다"를 $I(\lambda)$로 쓰자. $\mu$에 대해서도 같다. 그러면 $G(w, u)$는 다음 가운데 하나가 성립한다는 것과 같다.
- $w = 0$이거나 $w = 1$이다.
- $w = \mathtt{-}\lambda$이고 $I(\lambda)$이다.
- $w = \#\lambda\mathtt{,}\mu$이고 $I(\lambda)$, $I(\mu)$이다.
- $w = \mathtt{+}\lambda\mathtt{,}\mu$이고 $I(\lambda)$, $I(\mu)$이다.

게이트의 단어가 이 조건을 만족하는 것과, 조건을 만족하는 단어가 읽는 번호가 $|u|$ 이하인 게이트인 것은 표에서 바로 읽힌다. 단어를 이어 붙이고 견주는 것은 PF (6), 길이를 견주는 것은 BF (4)의 (i)에 의하므로 $G \in \mathsf{P}$이다.

$e \in Q^*$의 $\mathtt{;}$으로 끝맺은 목록으로서의 항의 개수를 $M$, $i$번째 항을 $e_i$라 하자. LO (1)의 (ii), (iii)에 의해 $1^M$과 $e_i$는 $e$와 $1^i$의 $\mathsf{FP}$에 속하는 함수이다. $e$가 회로의 부호인 것은 정확히 다음이 모두 성립할 때이다.
- $e$는 목록이고 $M \ge 2$이며 $e_1 \in \{1\}^*$이다.
- $2 \le i \le M - 1$인 모든 $i$에서 $e_i \in \mathcal{G}_{|e_1| + i - 2}$이다.
- $e_M$은 $\mathtt{,}$로 끝맺은 목록이고 항이 하나 이상이며, 모든 항이 $\{1\}^*$의 원소이고 길이가 $1$ 이상 $|e_1| + M - 2$ 이하이다.

이때 $n = |e_1|$, $s = M - 2$이고 $e_{t+1} = g_t$이므로, 둘째 조건은 $g_t \in \mathcal{G}_{n+t-1}$이고 셋째 조건은 출력의 번호가 $n + s$ 이하라는 것이다. $1^{|e_1| + i - 2}$과 같은 $1$의 줄은 BF (2)의 (i), (iii)에 의해 얻는다($i \ge 2$이므로 $|e_1| + i - 2 \ge 0$이다). 목록인 것은 LO (1)의 (i), 항에 대한 한정은 $G$와 위의 조건에 LO (4)의 (ii)를 쓴 것이다. 따라서 회로의 부호 전체의 언어는 $\mathsf{P}$에 속한다. 부호에서 $1^n = e_1$, $1^s = 1^{M-2}$이고 $1^m$은 LO (1)의 (ii)로 $e_M$에서 얻는다. 부호가 아니면 값을 $\varepsilon$으로 하는 경우 나누기로 세 함수를 얻는다.

**(6)** (i) $w \in Q^*$, $z \in \{0, 1\}^*$에 대하여 (5)의 (ii)의 $\lambda$, $\mu$를 쓰고, BF (3)의 (ii)의 $\operatorname{at}$으로 값이 $\{0, 1\}^*$에 있는 함수 $b(w, z)$를 다음과 같이 정한다. $w = 0$이면 $0$, $w = 1$이면 $1$이다. 그 밖에서 $w$의 첫 글자가 $\mathtt{-}$이면, $\operatorname{at}(z, \lambda) = 0$일 때 $1$이고 아니면 $0$이다. 첫 글자가 $\#$이면, $\operatorname{at}(z, \lambda) = \operatorname{at}(z, \mu) = 1$일 때 $1$이고 아니면 $0$이다. 첫 글자가 $\mathtt{+}$이면, $\operatorname{at}(z, \lambda) = 1$이거나 $\operatorname{at}(z, \mu) = 1$일 때 $1$이고 아니면 $0$이다. 나머지 $w$에서는 $0$이다. 첫 글자는 BF (1)의 (i)로 얻으므로 $b \in \mathsf{FP}$이다. $w \in \mathcal{G}_{|z|}$이면 $\operatorname{at}(z, 1^i) = z(i)$이므로 $b(w, z) = w[z]$이다.

$z \in \{0, 1\}^*$에서 $z$ 뒤에 글자 하나를 붙이는 함수
$$
\begin{aligned}
&\sigma(e, x, z) = z\, b(e_i, z), \\
&i = (|z| \mathbin{\dot{-}} |x|) + 2
\end{aligned}
$$
를 생각하자. 여기서 $\mathbin{\dot{-}}$은 BF (2)의 (iii)의 것이고, $i > M$이면 $e_i = \varepsilon$이다. LO (1)의 (iii)에 의해 $\sigma \in \mathsf{FP}$이다. $|\sigma(e, x, z)| = |z| + 1$이므로 BR (4)의 (iii)과 BR (3)에 의해, $u \in \{1\}^*$에서 $z$를 $x$에서 시작해 $\sigma$를 $|u|$번 되풀이한 단어는 $(u, e, x)$의 $\mathsf{FP}$에 속하는 함수이다.

$e = \langle C \rangle$이고 $|x| = n$이라 하자. $t - 1$번 되풀이한 단어가 $v_{t-1}$이면($1 \le t \le s$) 그 길이는 $n + t - 1$이므로 $i = t + 1$, $e_i = g_t$이고, 다음 단어는 $v_{t-1}\, g_t[v_{t-1}] = v_t$이다. $v_0 = x$이므로 $s$번 되풀이한 단어는 $V_C(x)$이다. (5)의 (ii)에 의해 $1^s$은 $e$의 $\mathsf{FP}$에 속하는 함수이고 "$e$가 회로의 부호이고 $1^n = 1^{|x|}$이다"는 $\mathsf{P}$에 속하므로, 이 조건이 성립하지 않을 때 $\varepsilon$으로 하는 경우 나누기로 첫째 함수를 얻는다. 같은 조건에서 $C(x)$는 $e_M = [1^{o_1}, \dots, 1^{o_m}]_{\mathtt{,}}$의 항마다 $\operatorname{at}(V_C(x), 1^{o_j})$를 구해 차례로 이은 단어이므로 LO (3)에 의해 둘째 함수를 얻는다.

(ii) 이 관계는 "$e$가 회로의 부호이고 $1^n = 1^{|x|}$, $1^m = 1$이며 $\operatorname{eval}(e, x) = 1$이다"이다. (5)의 (ii)와 (i)에 의해 $\mathsf{P}$에 속한다.
:::

## 예시와 반례

:::example[두 입력이 다른지 묻는 회로]
입력이 $2$개이고 두 글자가 다르면 $1$, 같으면 $0$을 내는 회로를 만들어 봅시다. "적어도 하나가 $1$이고, 둘 다 $1$은 아니다"를 그대로 적으면 됩니다.

| 번호 | 게이트 | $x = 10$에서의 값 |
|---|---|---|
| $1$ | 입력 $x(1)$ | $1$ |
| $2$ | 입력 $x(2)$ | $0$ |
| $3$ | $1 \vee 2$ | $1$ |
| $4$ | $1 \wedge 2$ | $0$ |
| $5$ | $\neg 4$ | $1$ |
| $6$ | $3 \wedge 5$ | $1$ |

$C = (2, (1 \vee 2, 1 \wedge 2, \neg 4, 3 \wedge 5), (6))$이고 크기는 $4$입니다. $V_C(10) = 101011$이고 $C(10) = 1$입니다. $x = 11$이면 $V_C(11) = 111100$이므로 $C(11) = 0$입니다.

부호는 다음 단어입니다. 줄이 넘어가는 곳은 보기 좋게 나눈 것이고 단어에는 없습니다.
$$
\begin{aligned}
&11\mathtt{;} \\
&\mathtt{+}1\mathtt{,}11\mathtt{;} \quad \#1\mathtt{,}11\mathtt{;} \\
&\mathtt{-}1111\mathtt{;} \quad \#111\mathtt{,}11111\mathtt{;} \\
&111111\mathtt{,;}
\end{aligned}
$$
길이는 $40$이고, (5)의 (i)의 두 수 $2 + 8 + 2 + 2 = 14$와 $6 \cdot 13 = 78$ 사이에 있습니다.
:::

:::example[게이트가 없는 회로와 입력이 없는 회로]
$(2, (), (2, 1))$은 게이트가 없는 회로입니다. 출력의 번호가 모두 입력이고, 두 글자의 순서를 바꾸어 내보냅니다. $C(10) = 01$입니다. 크기는 $0$이고 부호는 $11\mathtt{;}11\mathtt{,}1\mathtt{,;}$입니다.

$(0, (1), (1))$은 입력이 없는 회로입니다. 상수 게이트 $1$이 하나 있고 그 번호가 $1$입니다. 받을 수 있는 입력은 $\varepsilon$뿐이고 $C(\varepsilon) = 1$입니다. 부호는 $\mathtt{;}1\mathtt{;}1\mathtt{,;}$로, 첫 항이 $1^0 = \varepsilon$입니다.

입력도 게이트도 없으면 출력이 가리킬 번호가 없습니다. 그래서 $n = s = 0$인 회로는 없습니다.
:::

:::counterexample[자기 번호를 읽는 게이트]
$n = 0$이고 게이트가 하나인데 그 게이트가 $\neg 1$이라고 해 봅시다. 이 게이트의 번호는 $1$이므로 자기 값을 뒤집은 것이 자기 값이어야 합니다. 그런 값은 $0$도 $1$도 아닙니다. 회로의 정의는 $g_1 \in \mathcal{G}_0 = \{0, 1\}$을 요구하므로 $(0, (\neg 1), (1))$은 회로가 아닙니다.

게이트가 앞의 번호만 읽는다는 조건 덕분에 값이 차례로 하나씩 정해집니다. (1)의 식을 만족하는 단어가 정확히 하나라는 증명도 이 조건을 씁니다.
:::

:::counterexample[같은 함수를 계산하는 크기가 다른 회로]
입력 하나를 그대로 내보내는 함수를 $(1, (), (1))$은 크기 $0$으로, $(1, (1 \wedge 1), (2))$는 크기 $1$로 계산합니다. (2)에 의해 더 큰 크기로도 얼마든지 계산할 수 있습니다. 따라서 "함수 $f$의 회로의 크기"라고만 하면 수가 정해지지 않습니다. $f$를 계산하는 회로 가운데 가장 작은 크기를 말하는지, 어떤 크기 이하인 회로가 있다는 말인지 적어야 합니다.
:::

## 확인 질문

:::check[입력 $n \ge 1$개가 모두 $1$인지 묻는 함수를 (4)보다 훨씬 작은 회로로 계산할 수 있나요?]
크기 $n - 1$이면 됩니다. $n = 1$이면 게이트 없이 입력 $1$을 출력으로 둡니다. $n \ge 2$이면 첫 게이트를 $1 \wedge 2$로 하고, 그 뒤로는 바로 앞 게이트와 다음 입력의 논리곱을 차례로 적습니다. $n = 4$이면 게이트는 $1 \wedge 2$, $5 \wedge 3$, $6 \wedge 4$이고 출력의 번호는 $7$입니다. (4)의 상한은 $5 \cdot 2^4 - 4 = 76$입니다. (4)는 어떤 함수에나 통하는 상한이므로 함수 하나하나에서는 아주 클 수 있습니다.
:::

:::check[첫째 예시의 회로에서 $x(2)$를 상수 $1$로 바꾸면 (3)의 (iv)는 크기가 얼마인 회로를 주나요? 더 작은 회로도 있나요?]
크기 $4 + 2 = 6$인 회로를 줍니다. 상수 게이트 $0$과 $1$이 앞에 붙고, 쓰지 않는 상수 $0$도 셉니다. 이 회로는 $x(1)$과 $1$이 다른지 묻는 것이므로 $x(1)$을 뒤집은 값을 냅니다. 같은 함수를 $(1, (\neg 1), (2))$가 크기 $1$로 계산합니다. (3)의 (iv)는 크기가 많아야 둘 늘어나는 회로가 있다는 것이고, 가장 작은 회로를 준다는 말은 아닙니다.
:::
