---
title: 시계가 달린 보편 함수
title_en: A Clocked Universal Function
aliases: [보편 튜링 기계, 시간을 정한 흉내, 배치의 부호, 한 걸음 함수, 걸음 수를 정한 계산, universal Turing machine, timed universal machine, step counter, configuration code]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q04"]
level: undergrad
proof: full
summary: 기계의 부호와 입력과 1 의 줄로 적은 걸음 수를 받아, 그 기계가 그 걸음 안에 입력을 수용하는지 거부하는지 아직 멈추지 않았는지를 답하는 함수가 다항 시간 함수라는 정리이다. 배치를 단어로 적고 한 걸음을 단어의 함수로 만들어 되풀이한다. P 에 속하는 언어는 정확히, 부호 하나와 다항식 하나를 정하고 이 함수로 답을 읽을 수 있는 언어이다.
requires: [code-of-a-turing-machine, turing-machine, time-and-space-of-a-turing-machine, polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-list-operations, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: barak-introduction-tcs
    loc: "Timed Universal Turing Machine, lec_11_running_time.md:413–440, #timeduniversalTM; lec_08_uncomputability.md:68, #universaltmthm"
    checked: original
    note: "출처의 함수는 T 걸음 안에 멈추지 않으면 0 을 준다. 이 항목은 거부와 아직 멈추지 않은 것을 0 과 ε 으로 가른다. 걸음 수를 1 의 줄로 주는 것이 같다. 출처의 증명은 다른 계산 모형으로 옮겨 가는 개요이고, 이 항목은 배치의 부호를 재귀로 고쳐 간다. lec_08 의 정리는 걸음 수의 제한이 없는 보편 기계이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Universal/PolyTime.lean:252 (computableInPolyTime_universal); Universal/Basic.lean:91 (SCfg), 185 (step), 208 (simulate); Universal/Bound.lean:259 (length_eCfg_iterate_le)"
    checked: original
    note: "출처도 배치의 부호와 한 걸음 함수를 정하고, 걸음마다 부호의 길이를 부호의 길이와 입력의 길이와 걸음 수로 어림한 뒤 되풀이한다. 출처의 기계는 테이프가 여러 개이고 출력까지 준다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:16962 (Universal Turing machine)"
    checked: original
    note: "걸음 수의 제한이 없는 보편 기계이다. 걸음마다 전이표에서 맞는 줄을 찾는 것이 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
표준 기계, 부호 $\operatorname{desc}(M)$, 단어 $w \in \{0, 1\}^*$가 뜻하는 기계 $M_w$, $u(w)$, $v(w)$, 글자의 번호는 [[code-of-a-turing-machine|튜링 기계의 부호]]의 것이고, 테이프, 배치, 걸음, 처음 배치, 자료 글자는 [[turing-machine|튜링 기계]]의 것이다. 배치 $c$에서 $t$걸음 뒤의 배치는 $M^t(c)$이다. $\mathsf{FP}$, $\mathsf{P}$, 다항 시간 관계는 [[polynomial-time-function|다항 시간 함수]], 입력 알파벳과 시간 안에 결정한다는 것은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 목록 $[\dots]_c$는 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 것이다. $B$는 원소가 모두 $0$ 이상인 입력 알파벳, $E$는 입력 알파벳이고, 걸음 수 $t$는 길이가 $t$인 단어 $z \in E^*$로 준다. 단항 표기 $1^t$을 $z$로 써도 된다.

**배치의 부호.** $w \in \{0, 1\}^*$이고 $c = (q, \tau, p)$가 $M_w$의 배치라 하자. $K \ge p$이고 $j > K$인 모든 $j$에서 $\tau(j) = \square$일 때
$$
\begin{aligned}
&\operatorname{conf}_K(c) = [1^q, 1^{p+1}, y]_{\mathtt{;}}, \\
&y = [1^{\tau(0) + 3}, \dots, 1^{\tau(K) + 3}]_{\mathtt{,}}
\end{aligned}
$$
를 $c$를 칸 $K$까지 적은 **부호**라 한다. $\{1, \mathtt{,}, \mathtt{;}\}$ 위의 단어이다. $\operatorname{conf}_K(c)$는 $c$와 $K$를 정한다.

**$x$에서의 계산.** $x \in B^*$의 글자가 모두 $M_w$의 글자이면, 곧 $v(w) - 3$ 이하이면 $x$를 $M_w$가 **읽을 수 있다**고 하자. $x \in \{0, 1, \#\}^*$이면 모든 $w$에서 읽을 수 있다. $M_w$가 $x$를 **$t$걸음 안에 수용한다**(거부한다, 멈춘다)는 것은 $x$를 읽을 수 있고 $M_w^t(I_{M_w}(x))$의 상태가 $2$라는 것(각각 $3$이라는 것, $2$ 또는 $3$이라는 것)이다. 함수 $\operatorname{clock} : \{0, 1\}^* \times B^* \times E^* \to \{0, 1\}^*$를
$$
\operatorname{clock}(w, x, z) =
\begin{cases}
1 & (\text{a}) \\
0 & (\text{b}) \\
\varepsilon & (\text{c})
\end{cases}
$$
로 정한다. (a)는 $M_w$가 $x$를 $|z|$걸음 안에 수용할 때, (b)는 $|z|$걸음 안에 거부하거나 $x$를 읽을 수 없을 때, (c)는 $x$를 읽을 수 있으나 $|z|$걸음 안에 멈추지 않을 때이다.

다음이 성립한다.

1. (배치의 부호) "$e$는 $M_w$의 어떤 배치 $c$와 어떤 $K$에서 $\operatorname{conf}_K(c)$이다"인 $(w, e) \in \{0, 1\}^* \times \{1, \mathtt{,}, \mathtt{;}\}^*$ 전체는 $\mathsf{P}$에 속한다. $w$와 $x$에서, $x$를 읽을 수 있으면 $\operatorname{conf}_{|x|}(I_{M_w}(x))$이고 아니면 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이다.
2. (한 걸음) $\mathsf{FP}$의 원소인 함수 $\operatorname{step} : \{0, 1\}^* \times \{1, \mathtt{,}, \mathtt{;}\}^* \to \{1, \mathtt{,}, \mathtt{;}\}^*$가 있어 다음이 성립한다. $c = (q, \tau, p)$가 $M_w$의 배치이고 한 걸음 뒤의 배치 $M_w(c)$에서 머리의 자리가 $p'$이면
   $$
   \begin{aligned}
   &\operatorname{step}(w, \operatorname{conf}_K(c)) \\
   &\quad = \operatorname{conf}_{\max(K, p')}(M_w(c))
   \end{aligned}
   $$
   이다. $c$가 멈춤 배치이면 $\operatorname{step}(w, \operatorname{conf}_K(c)) = \operatorname{conf}_K(c)$이다. $e$가 $M_w$의 배치의 부호가 아니면 $\operatorname{step}(w, e) = \varepsilon$이다. 모든 $w$, $e$에서 $|\operatorname{step}(w, e)| \le |e| + 2|w| + 14$이다.
3. ($t$걸음) $w$, $x$, $z$에서, $x$를 읽을 수 있으면 $M_w^{|z|}(I_{M_w}(x))$의 부호 $\operatorname{conf}_K$이고 아니면 $\varepsilon$인 함수 $\operatorname{run}(w, x, z)$는 $\mathsf{FP}$의 원소이다. 여기서 $K$는 $|x|$와 처음부터 $|z|$걸음 뒤까지의 머리의 자리 가운데 가장 큰 수이다. $K \le |x| + |z|$이고
   $$
   \begin{aligned}
   &|\operatorname{run}(w, x, z)| \\
   &\quad \le (|w| + 8)(|x| + |z| + 2)
   \end{aligned}
   $$
   이다.
4. (보편 함수) $\operatorname{clock} \in \mathsf{FP}$이다. $\operatorname{clock}(w, x, z) \ne \varepsilon$이고 $|z'| \ge |z|$이면 $\operatorname{clock}(w, x, z') = \operatorname{clock}(w, x, z)$이다. $x$를 읽을 수 있으면 $\operatorname{clock}(w, x, \varepsilon) = \varepsilon$이다.
5. (관계) "$M_w$가 $x$를 $|z|$걸음 안에 수용한다", "$M_w$가 $x$를 $|z|$걸음 안에 거부한다", "$M_w$가 $x$를 $|z|$걸음 안에 멈춘다"인 $(w, x, z)$ 전체는 각각 $\mathsf{P}$에 속한다.
6. ($\mathsf{P}$의 언어) 언어 $L \subseteq B^*$에 대하여 다음 셋은 서로 같다.
   - (i) $L \in \mathsf{P}$이다.
   - (ii) $w \in \{0, 1\}^*$와 수 $C, d \ge 1$이 있어, 모든 $x \in B^*$에서 $x \in L$인 것은 정확히 $\operatorname{clock}(w, x, 1^{C|x|^d + C}) = 1$일 때이다.
   - (iii) 수 $C, d \ge 1$과 $l_0$이 있어, $l \ge l_0$인 모든 수 $l$에 대하여 $|w| = l$인 $w \in \{0, 1\}^*$가 있고, 모든 $x \in B^*$에서 $\operatorname{clock}(w, x, 1^{C|x|^d + C})$은 $x \in L$이면 $1$, $x \notin L$이면 $0$이다.
7. (시간을 아는 언어) $T$가 수에서 수로 가는 함수이고, 언어 $L \subseteq B^*$를 $T$ 시간 안에 결정하는 테이프가 $1$개인 기계가 있다고 하자. 그러면 수 $l_0$이 있어, $l \ge l_0$인 모든 수 $l$에 대하여 $|w| = l$인 $w \in \{0, 1\}^*$가 있고, 모든 $x \in B^*$와 $|z| \ge T(|x|) + 1$인 모든 $z$에서 $\operatorname{clock}(w, x, z)$는 $x \in L$이면 $1$, $x \notin L$이면 $0$이다.
:::

:::english
Standard machines, codes $\operatorname{desc}(M)$, the machine $M_w$ meant by a word $w \in \{0, 1\}^*$, $u(w)$, $v(w)$ and the numbers of letters are as in "codes of Turing machines"; tapes, configurations, steps, initial configurations and data letters are as in "Turing machine". The configuration $t$ steps after $c$ is $M^t(c)$. $\mathsf{FP}$, $\mathsf{P}$ and polynomial-time relations are as in "polynomial-time functions", input alphabets and deciding within a time as in "time and space of a Turing machine", lists $[\dots]_c$ as in "polynomial-time operations on lists". $B$ is an input alphabet all of whose elements are at least $0$, $E$ is an input alphabet, and a number $t$ of steps is given by a word $z \in E^*$ of length $t$. The unary notation $1^t$ may be used as $z$.

**Codes of configurations.** Let $w \in \{0, 1\}^*$ and let $c = (q, \tau, p)$ be a configuration of $M_w$. If $K \ge p$ and $\tau(j) = \square$ for all $j > K$, then
$$
\begin{aligned}
&\operatorname{conf}_K(c) = [1^q, 1^{p+1}, y]_{\mathtt{;}}, \\
&y = [1^{\tau(0) + 3}, \dots, 1^{\tau(K) + 3}]_{\mathtt{,}}
\end{aligned}
$$
is called the **code** of $c$ written up to cell $K$. It is a word over $\{1, \mathtt{,}, \mathtt{;}\}$. $\operatorname{conf}_K(c)$ determines $c$ and $K$.

**The computation on $x$.** We say that $M_w$ **can read** $x \in B^*$ if all letters of $x$ are letters of $M_w$, that is, at most $v(w) - 3$. If $x \in \{0, 1, \#\}^*$, every $M_w$ can read it. That $M_w$ **accepts** (rejects, halts on) $x$ **within $t$ steps** means that $M_w$ can read $x$ and the state of $M_w^t(I_{M_w}(x))$ is $2$ (is $3$, is $2$ or $3$, respectively). The function $\operatorname{clock} : \{0, 1\}^* \times B^* \times E^* \to \{0, 1\}^*$ is defined by
$$
\operatorname{clock}(w, x, z) =
\begin{cases}
1 & (\text{a}) \\
0 & (\text{b}) \\
\varepsilon & (\text{c})
\end{cases}
$$
where (a) is the case that $M_w$ accepts $x$ within $|z|$ steps, (b) the case that it rejects $x$ within $|z|$ steps or cannot read $x$, and (c) the case that it can read $x$ but does not halt within $|z|$ steps.

The following hold.

1. (Codes of configurations) The set of all $(w, e) \in \{0, 1\}^* \times \{1, \mathtt{,}, \mathtt{;}\}^*$ such that $e$ is $\operatorname{conf}_K(c)$ for some configuration $c$ of $M_w$ and some $K$ is in $\mathsf{P}$. The function with value $\operatorname{conf}_{|x|}(I_{M_w}(x))$ at $w$ and $x$ if $M_w$ can read $x$, and $\varepsilon$ otherwise, is in $\mathsf{FP}$.
2. (One step) There is a function $\operatorname{step} : \{0, 1\}^* \times \{1, \mathtt{,}, \mathtt{;}\}^* \to \{1, \mathtt{,}, \mathtt{;}\}^*$ in $\mathsf{FP}$ with the following properties. If $c = (q, \tau, p)$ is a configuration of $M_w$ and the head is at $p'$ in the configuration $M_w(c)$ one step later, then
   $$
   \begin{aligned}
   &\operatorname{step}(w, \operatorname{conf}_K(c)) \\
   &\quad = \operatorname{conf}_{\max(K, p')}(M_w(c)).
   \end{aligned}
   $$
   If $c$ is a halting configuration, $\operatorname{step}(w, \operatorname{conf}_K(c)) = \operatorname{conf}_K(c)$. If $e$ is not a code of a configuration of $M_w$, then $\operatorname{step}(w, e) = \varepsilon$. For all $w$, $e$ we have $|\operatorname{step}(w, e)| \le |e| + 2|w| + 14$.
3. ($t$ steps) The function $\operatorname{run}(w, x, z)$ whose value is the code $\operatorname{conf}_K$ of $M_w^{|z|}(I_{M_w}(x))$ if $M_w$ can read $x$, and $\varepsilon$ otherwise, is in $\mathsf{FP}$. Here $K$ is the largest among $|x|$ and the head positions from the beginning until after $|z|$ steps. We have $K \le |x| + |z|$ and
   $$
   \begin{aligned}
   &|\operatorname{run}(w, x, z)| \\
   &\quad \le (|w| + 8)(|x| + |z| + 2).
   \end{aligned}
   $$
4. (The universal function) $\operatorname{clock} \in \mathsf{FP}$. If $\operatorname{clock}(w, x, z) \ne \varepsilon$ and $|z'| \ge |z|$, then $\operatorname{clock}(w, x, z') = \operatorname{clock}(w, x, z)$. If $M_w$ can read $x$, then $\operatorname{clock}(w, x, \varepsilon) = \varepsilon$.
5. (Relations) The sets of all $(w, x, z)$ such that $M_w$ accepts $x$ within $|z|$ steps, such that $M_w$ rejects $x$ within $|z|$ steps, and such that $M_w$ halts on $x$ within $|z|$ steps are each in $\mathsf{P}$.
6. (The languages in $\mathsf{P}$) For a language $L \subseteq B^*$ the following three are equivalent.
   - (i) $L \in \mathsf{P}$.
   - (ii) There are $w \in \{0, 1\}^*$ and numbers $C, d \ge 1$ such that for all $x \in B^*$, $x \in L$ exactly when $\operatorname{clock}(w, x, 1^{C|x|^d + C}) = 1$.
   - (iii) There are numbers $C, d \ge 1$ and $l_0$ such that for every number $l \ge l_0$ there is $w \in \{0, 1\}^*$ with $|w| = l$ such that for all $x \in B^*$, $\operatorname{clock}(w, x, 1^{C|x|^d + C})$ is $1$ if $x \in L$ and $0$ if $x \notin L$.
7. (Languages with known time) Let $T$ be a function from numbers to numbers and suppose there is a machine with $1$ tape deciding the language $L \subseteq B^*$ in time $T$. Then there is a number $l_0$ such that for every number $l \ge l_0$ there is $w \in \{0, 1\}^*$ with $|w| = l$ such that for all $x \in B^*$ and all $z$ with $|z| \ge T(|x|) + 1$, $\operatorname{clock}(w, x, z)$ is $1$ if $x \in L$ and $0$ if $x \notin L$.
:::

## 직관

보드게임의 규칙서를 처음 보는 사람도 말을 규칙대로 옮길 수 있습니다. 지금 말이 있는 칸을 보고, 규칙서에서 맞는 줄을 찾고, 적힌 대로 합니다. 규칙서를 외우지 않아도 되고, 게임이 바뀌면 규칙서만 바꾸면 됩니다. $\operatorname{clock}$이 하는 일이 이것입니다. $w$가 규칙서, $x$가 처음 놓인 말, $z$가 "몇 번까지 옮길지"를 정하는 시계입니다.

판의 모습은 단어 하나로 적습니다. 상태의 번호, 머리가 몇째 칸에 있는지, 그리고 칸마다 적힌 글자의 번호를 차례로 적으면 됩니다. 한 걸음은 이 단어의 세 군데를 고칩니다. 상태를 바꾸고, 머리가 보던 칸의 번호를 바꾸고, 머리의 자리를 하나 늘리거나 줄이거나 그대로 둡니다. 머리가 적어 둔 부분의 바로 오른쪽으로 나가면 빈칸 하나를 덧붙입니다.

시계가 꼭 필요합니다. 어떤 기계는 멈추지 않으므로, 시계 없이 "수용하는가"를 묻는 것은 다항 시간은커녕 언제 답할 수 있을지 알 수 없습니다. 시계를 $1$의 줄로 주는 것도 까닭이 있습니다. 이진 표기로 $t$를 주면 $t$걸음을 따라가는 시간이 입력의 길이에 견주어 지나치게 길어질 수 있습니다.

답이 셋이라는 것에 주의합니다. $1$은 수용, $0$은 거부, $\varepsilon$은 "아직 모른다"입니다. 시계를 더 길게 주면 $\varepsilon$은 $1$이나 $0$으로 바뀔 수 있지만, 한 번 나온 $1$이나 $0$은 바뀌지 않습니다.

(6)에 의하면 $\mathsf{P}$의 언어는 저마다 단어 $w$와 수 $C$, $d$로 이름을 붙일 수 있습니다. 기계 전체를 단어로 늘어놓을 수 있으므로, $\mathsf{P}$의 언어 전체도 하나의 함수 $\operatorname{clock}$에 값을 바꿔 넣어 모두 얻을 수 있습니다.

## 증명

:::idea
배치의 부호를 목록으로 적었으므로, 한 걸음은 전이표에서 줄 하나를 읽고 목록의 항을 고치는 일이다. 한 걸음에 길이가 유계인 만큼만 늘어나므로 되풀이의 정리를 쓸 수 있다.
:::

:::hint
머리가 칸 $p$에 있으면 부호의 둘째 항 $1^{p+1}$은 그대로 테이프의 목록에서 읽을 항의 번호이다.
:::

:::hint
멈춤 배치에서는 전이표가 아무것도 바꾸지 않으므로 경우를 따로 나누지 않아도 된다.
:::

:::proof
[[code-of-a-turing-machine|튜링 기계의 부호]]의 번호는 "MD", [[turing-machine|튜링 기계]]의 번호는 "TM", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 합성과 경우 나누기와 논리 연산은 CL (1)–(4)에 의하며 다시 적지 않는다. $W = |w|$로 쓴다. MD (3)의 (ii)에 의해 $u(w), v(w) \le W + 5$이다.

**부호가 배치를 정한다는 것.** LO (1)의 (i)과 (8)에 의해 $\operatorname{conf}_K(c)$는 $q$, $p$, $K$와 $\tau(0), \dots, \tau(K)$를 정하고, $j > K$이면 $\tau(j) = \square$이다.

**(1)** $e$가 $M_w$의 배치의 부호인 것은 다음이 모두 성립하는 것과 같다. $e$는 $\mathtt{;}$으로 끝맺은 목록이고 항이 $3$개이다. 첫 두 항은 $\{1\}^*$의 원소이고 셋째 항 $y$는 $\mathtt{,}$로 끝맺은, 항이 $\{1\}^*$의 원소인 목록이다. 첫 항의 길이는 $1$ 이상 $u(w)$ 이하이다. 둘째 항의 길이는 $1$ 이상이고 $y$의 항의 개수 이하이다. $y$의 첫 항은 $1$이고, 나머지 항의 길이는 $2$ 이상 $v(w)$ 이하이다. 뒤의 두 조건은 $p \le K$와, 테이프의 칸 $0$에만 ${\blacktriangleright}$가 있다는 것이다. LO (1), (4)의 (ii), (8), BF (4)의 (i), MD (3)의 (i)에 의해 이 관계는 $\mathsf{P}$에 속한다.

$x$를 읽을 수 있다는 것은 $B$의 글자 $a$마다 "$a$가 $x$에 나오면 $|1^{a+3}| \le v(w)$"인 것이고, $B$가 유한하므로 BF (1)의 (iv)에 의해 $\mathsf{P}$에 속한다. $a$를 $1^{a+3}\mathtt{,}$로 보내는 준동형을 $h$라 하면
$$
\begin{aligned}
&\operatorname{conf}_{|x|}(I_{M_w}(x)) \\
&\quad = 1\mathtt{;}1\mathtt{;}1\mathtt{,}h(x)\mathtt{;}
\end{aligned}
$$
이므로 BF (1)의 (iii)에 의한다.

**(2)** $e$가 $M_w$의 배치의 부호가 아니면 $\varepsilon$으로 두고, 부호이면 세 항을 $s$, $t$, $y$라 하고 $g = \operatorname{item}_{\mathtt{,}}(y, t)$로 둔다. $e = \operatorname{conf}_K(c)$이면 $s = 1^q$, $t = 1^{p+1}$이고 $g = 1^{\tau(p) + 3}$이다. 전이함수의 값을 $\delta(q, \tau(p)) = (q', b, d)$라 하면 MD (3)의 (iii)에 의해 $1^{q'}$, $1^{b+3}$, $1^{d+2}$를 $w$, $s$, $g$에서 $\mathsf{FP}$의 함수로 얻는다. 여기에서
- $s' = 1^{q'}$,
- $t' = 1^{(|t| + (d + 2)) \mathbin{\dot{-}} 2} = 1^{p + d + 1}$,
- $y'$은 $\operatorname{putL}_{\mathtt{,}}(y, t, 1^{b+3})$이고, $|t'|$이 $y$의 항의 개수보다 크면 그 뒤에 $11\mathtt{,}$를 붙인 것

으로 두고 $\operatorname{step}(w, e) = [s', t', y']_{\mathtt{;}}$으로 정한다. LO (1)과 BF (2)에 의해 $\operatorname{step} \in \mathsf{FP}$이다.

$M_w(c) = (q', \tau', p')$은 $p' = p + d$, $\tau'(p) = b$이고 다른 칸에서 $\tau' = \tau$인 배치이다. $p' \ge 0$이다($p = 0$이면 $\tau(0) = {\blacktriangleright}$이고 튜링 기계의 조건 (가)에 의해 $d \ge 0$이다). $p' \le K$이면 $y'$은 $\tau'$을 칸 $K$까지 적은 목록이다. $p' > K$이면 $p' = K + 1$이고 $\tau'(K + 1) = \square$의 번호가 $2$이므로 $y'$은 칸 $K + 1$까지 적은 목록이다. 이로써 식이 성립한다. $c$가 멈춤 배치이면 $q' = q$, $b = \tau(p)$, $d = 0$이므로 부호가 그대로이다.

길이는 상태에서 $u(w)$ 이하, 고친 칸에서 $v(w)$ 이하, 머리의 자리에서 $1$ 이하, 덧붙인 칸에서 $3$ 이하로 늘어나므로 합이 $2(W + 5) + 4 = 2W + 14$ 이하이다.

**(3)** $x$를 읽을 수 없으면 $\varepsilon$으로 둔다. $e$를 (1)의 처음 배치의 부호라 하고, $w$를 매개변수로 하여 $\operatorname{step}(w, \cdot)$를 $e$에서 $|z|$번 되풀이한다. (2)의 길이의 식에 의해 $p(n) = 2n + 14$로 BR (4)의 (iii)의 가정이 성립하므로 BR (3)에 의해 $\operatorname{run} \in \mathsf{FP}$이다. TM (1)과 (2)에 의해 $j$에 대한 [[mathematical-induction|귀납법]]으로, $j$번 한 값은 $M_w^j(I_{M_w}(x))$를, $|x|$와 $j$걸음 뒤까지의 머리의 자리 가운데 가장 큰 칸까지 적은 부호이다. TM (3)의 (i)에 의해 $j$걸음 뒤의 머리의 자리는 $j$ 이하이므로 $K \le |x| + |z|$이다. $N = |x| + |z| + 1$로 두면 $K + 1 \le N$이고, 부호의 길이는
$$
\begin{aligned}
&u(w) + (K + 1) \\
&\quad + (K + 1)(v(w) + 1) + 3 \\
&\le (W + 5) + N + N(W + 6) + 3 \\
&\le (W + 8)(N + 1)
\end{aligned}
$$
이하이다.

**(4)** $x$를 읽을 수 없으면 $0$, 아니면 $\operatorname{run}(w, x, z)$의 첫 항이 $11$이면 $1$, $111$이면 $0$, 그 밖이면 $\varepsilon$이므로 $\operatorname{clock} \in \mathsf{FP}$이다. TM (2)의 (i)에 의해 멈춤 배치는 그 뒤로 바뀌지 않고, 읽을 수 있는지는 $z$와 상관없으므로 둘째 문장이 나온다. 처음 상태 $1$은 멈춤 상태가 아니므로 셋째 문장이 나온다.

**(5)** 수용한다는 것은 $\operatorname{clock}(w, x, z) = 1$이고, 거부한다는 것은 $x$를 읽을 수 있고 $\operatorname{clock}(w, x, z) = 0$이라는 것이다. 멈춘다는 것은 둘 가운데 하나가 성립한다는 것이다.

**(7)** 결정하는 기계의 자료 글자는 $B$의 원소를 모두 포함한다. MD (1)에 의해 $B$의 원소를 모두 자료 글자로 갖고 $L$을 $T(n) + 1$ 시간 안에 결정하는 표준 기계 $M'$이 있다. $l_0 = |\operatorname{desc}(M')|$으로 두면 MD (4)에 의해 $l \ge l_0$마다 $|w| = l$이고 $M_w = M'$인 $w$가 있다. 모든 $x \in B^*$를 읽을 수 있고, $|z| \ge T(|x|) + 1$이면 $|z|$걸음 안에 멈추므로 $\operatorname{clock}$의 값은 진술과 같다.

**(6)** (i) $\Rightarrow$ (iii). PF (5)의 (ii)에 의해 다항식으로 유계인 $T$와, $L$을 $T$ 시간 안에 결정하는 테이프가 $1$개인 기계가 있다. [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (2)의 (i), (ii), (iv)에 의해 모든 $n$에서 $T(n) + 1 \le C n^d + C$인 $C, d \ge 1$이 있다. (7)을 $z = 1^{C|x|^d + C}$으로 쓴다. (iii) $\Rightarrow$ (ii). $l = l_0$에서의 $w$를 쓴다. (ii) $\Rightarrow$ (i). $w$, $C$, $d$를 정해 두면 $x$에서 $\operatorname{clock}(w, x, 1^{C|x|^d + C})$은 (4)와 BF (2)의 (iv)에 의해 $\mathsf{FP}$의 함수이고, $L$은 그 값이 $1$인 $x$ 전체이므로 $\mathsf{P}$에 속한다.
:::

## 예시와 반례

:::example[한 걸음을 단어로 따라가기]
$M_w$가 상태 $1$에서 ${\blacktriangleright}$를 읽으면 그대로 두고 오른쪽으로 가는 기계라 합시다. $x = 1$이면 처음 배치의 부호는 $1\mathtt{;}1\mathtt{;}1\mathtt{,}1111\mathtt{,}\mathtt{;}$입니다. 차례로 상태 $1$, 머리는 첫째 항(칸 $0$), 칸 $0$에 번호 $1$인 ${\blacktriangleright}$, 칸 $1$에 번호 $4$인 $1$입니다. 한 걸음 뒤에는 머리의 항만 바뀌어 $1\mathtt{;}11\mathtt{;}1\mathtt{,}1111\mathtt{,}\mathtt{;}$이 됩니다. 한 번 더 오른쪽으로 가면 머리가 칸 $2$로 나가므로 빈칸의 번호 $11$이 덧붙습니다. 상태와 칸 $1$의 글자가 그대로라면 $1\mathtt{;}111\mathtt{;}1\mathtt{,}1111\mathtt{,}11\mathtt{,}\mathtt{;}$입니다.
:::

:::example[부호가 아닌 단어]
$w = \varepsilon$은 어떤 부호로도 시작하지 않으므로 $M_w = M_{\mathrm{rej}}$입니다. $x \in \{0, 1\}^*$이면 $\operatorname{clock}(\varepsilon, x, \varepsilon) = \varepsilon$이고 $\operatorname{clock}(\varepsilon, x, 1) = 0$입니다. 한 걸음에 거부하기 때문입니다.
:::

:::counterexample[시계가 짧으면 거부가 아니다]
$\operatorname{clock}(w, x, z) \ne 1$이라고 해서 $M_w$가 $x$를 거부하는 것은 아닙니다. 값이 $\varepsilon$이면 더 긴 시계에서 수용할 수도 있습니다. 여집합을 다룰 때는 "거부한다"와 "그 걸음 안에 수용하지 않는다"를 구별해야 합니다. (6)의 (ii)는 뒤의 말로 적혀 있고, (iii)은 $x \notin L$일 때 정말로 거부하는 $w$를 줍니다.
:::

:::counterexample[시계를 이진 표기로 주면]
$t$를 이진 표기로 준 $(w, x, \operatorname{bin}(t))$에서 $t$걸음 뒤의 배치의 부호를 구하는 함수는 $\mathsf{FP}$의 원소가 아닙니다. 멈추지 않고 오른쪽으로만 가는 기계에서는 $t$걸음 뒤의 부호의 길이가 $t$보다 큰데, 입력의 길이는 $|w| + |x| + |\operatorname{bin}(t)|$이고 $t = 2^k$이면 $|\operatorname{bin}(t)| = k + 1$이기 때문입니다.
:::

## 확인 질문

:::check[(6)의 (ii)에서 w 를 하나 고르면 x 의 길이가 아무리 커져도 같은 w 를 씁니다. 왜 이것이 중요할까요?]
길이마다 다른 $w$를 써도 된다고 하면 다른 말이 됩니다. $\mathsf{P}$의 언어는 기계 하나가 모든 길이의 입력을 다룹니다. $w$가 $x$와 상관없이 정해져 있어서, $x$만을 입력으로 하는 다항 시간 함수를 얻습니다.
:::

:::check[M_w 가 자기 부호 w 를 |w|² 걸음 안에 수용하는 w 전체의 언어는 P 에 속할까요?]
그렇습니다. $w \in \{0, 1\}^*$는 모든 표준 기계가 읽을 수 있습니다. (5)의 첫 관계에 $x = w$, $z = 1^{|w|^2}$을 넣으면 됩니다. $1^{|w|^2}$은 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)로 얻습니다.
:::
