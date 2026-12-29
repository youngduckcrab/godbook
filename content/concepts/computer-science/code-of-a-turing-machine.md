---
title: 튜링 기계의 부호
title_en: Codes of Turing Machines
aliases: [표준 기계, 기계의 부호, 전이표의 부호, 기계의 번호, 부호 늘이기, description of a Turing machine, encoding of machines, padding]
kind: definition
field: computer-science
msc: ["68Q04", "68Q15"]
level: undergrad
summary: 테이프가 하나이고 상태와 글자에 표준 이름을 붙인 기계를 0 과 1 로 된 단어 하나로 적는 방법을 정한다. 단어마다 기계가 하나씩 정해지게 하고, 같은 기계를 뜻하는 단어가 어떤 길이부터는 모든 길이에 있게 한다. 단어가 부호로 시작하는지, 그 기계의 전이표에서 한 줄이 무엇인지를 다항 시간에 알 수 있고, 표준 기계 전체에 번호를 붙일 수 있다.
requires: [turing-machine, time-and-space-of-a-turing-machine, building-turing-machines, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, formal-language, string-of-symbols, prime-number, well-ordering-principle]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Universal/Basic.lean:70 (Desc), Universal/Decode.lean:82 (decodeDesc), 85 (decodeDesc_eDesc), 90 (decodeDesc_unframe_frame_append)"
    checked: original
    note: "출처도 상태와 글자를 수로 하는 기계를 전이표로 적고, 모든 단어가 어떤 기계를 뜻하게 하며, 부호의 뒤에 무엇을 붙여도 같은 기계로 읽히게 한다. (2)와 (4)가 이에 해당한다. 출처의 기계는 테이프가 여러 개이고, 표에 없는 전이에서 멈춘다. 이 항목은 테이프가 하나이고 표를 빠짐없이 적는다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "Encoding objects as strings, theory-of-computation-notes.tex:16823 (Encoding)"
    checked: original
    note: "출처는 부호가 갖출 조건으로 단사인 것과, 주어진 단어가 부호인지 판정하고 되돌릴 수 있는 것을 든다."
  - ref: barak-introduction-tcs
    loc: "lec_08_uncomputability.md:106, #representTM"
    checked: original
    note: "상태의 개수, 글자의 개수, 전이표의 값을 차례로 적은 수의 목록을 0, 1 의 단어로 적는다. 이 꼴이 아닌 단어는 모든 입력에서 바로 멈추는 기계를 뜻하게 하여, 모든 단어가 어떤 기계를 뜻하게 하는 것이 이 항목과 같다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:552–562 (공간 위계 정리의 증명 속의 부호화)"
    checked: original
    note: "1 로 시작하는 모든 단어가 기계를 뜻하게 하고, 앞에 0 을 몇 개 붙여도 같은 기계로 읽어 충분히 긴 모든 길이에 그 기계의 부호가 있게 한다. (4)와 같은 발상이고, 이 항목은 뒤에 붙인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
튜링 기계, 상태, 전이함수와 그 조건 (가), (나), (다), 자료 글자, 처음 배치는 [[turing-machine|튜링 기계]]의 것이고, 입력 알파벳, 수용 상태와 거부 상태, 시간 안에 결정한다는 것은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. $\mathsf{FP}$와 $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 목록 $[\dots]_c$는 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]], $\operatorname{val}$과 $\operatorname{word}$는 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 것이다. 단어와 언어는 [[formal-language|언어와 언어의 연산]], 앞부분은 [[string-of-symbols|기호열]]의 것이다. ${\blacktriangleright} = -2$, $\square = -1$, $\# = 2$, $\mathtt{,} = 3$, $\mathtt{;} = 4$라는 약속도 튜링 기계의 것이다.

**표준 기계.** $u \ge 3$, $v \ge 5$인 정수에 대하여, 테이프가 $1$개이고 상태의 집합이 $\{1, 2, \dots, u\}$, 글자의 집합이 $\{-2, -1, 0, \dots, v - 3\}$, 처음 상태가 $1$, 멈춤 상태의 집합이 $\{2, 3\}$이고 $2$가 수용 상태, $3$이 거부 상태인 튜링 기계를 **표준 기계**(standard machine)라 한다. 글자 $a$의 **번호**를 $a + 3$으로 정한다. 글자는 $v$개이고 번호는 $1, \dots, v$이다. $0$, $1$, $\#$은 모든 표준 기계의 자료 글자이다.

**전이표의 단어.** $M$이 위와 같은 표준 기계이고 전이함수가 $\delta$라 하자. 멈춤 상태가 아닌 상태 $q$와 $1 \le g \le v$에 대하여 $\delta(q, g - 3) = (q', b, d)$일 때
$$
\begin{aligned}
&\operatorname{row}_M(q, g) \\
&\quad = [1^q, 1^g, 1^{q'}, 1^{b+3}, 1^{d+2}]_{\mathtt{,}}
\end{aligned}
$$
로 둔다. 쌍 $(q, g)$를 $q = 1, 4, 5, \dots, u$의 순서로, $q$가 같으면 $g = 1, \dots, v$의 순서로 늘어놓고, 첫 항이 $[1^u, 1^v]_{\mathtt{,}}$이고 그 뒤의 항이 차례로 $\operatorname{row}_M(q, g)$인, $\#$으로 끝맺은 목록을 $\operatorname{tab}(M)$이라 한다. 항은 $1 + (u - 2)v$개이다.

**부호.** $\varphi(1) = 11$, $\varphi(\mathtt{,}) = 01$, $\varphi(\#) = 10$, $\varphi(\mathtt{;}) = 00$으로 정해지는 준동형 $\varphi : \{1, \mathtt{,}, \#, \mathtt{;}\}^* \to \{0, 1\}^*$에 대하여
$$
\operatorname{desc}(M) = \varphi(\operatorname{tab}(M)\mathtt{;})
$$
를 $M$의 **부호**(code)라 한다.

**단어가 뜻하는 기계.** $u = 3$, $v = 5$이고 $a \in \{-2, \dots, 2\}$마다 $\delta(1, a) = (3, a, 0)$인 표준 기계를 $M_{\mathrm{rej}}$라 하자. $w \in \{0, 1\}^*$에 대하여, $\operatorname{desc}(M)$이 $w$의 앞부분인 표준 기계 $M$이 있으면 $M_w = M$, 없으면 $M_w = M_{\mathrm{rej}}$로 정한다. (2)에 의해 이런 $M$은 많아야 하나이다. $M_w$의 상태의 개수와 글자의 개수를 $u(w)$, $v(w)$로 쓴다.

다음이 성립한다.

1. (표준 꼴로 바꾸기) $M$이 테이프가 $1$개이고 멈춤 상태의 집합이 서로 다른 두 상태로 된 $\{q_+, q_-\}$인 튜링 기계이고, $B$는 원소가 모두 $M$의 자료 글자이며 모두 $0$ 이상인 입력 알파벳이라 하자. 그러면 $B$의 원소를 모두 자료 글자로 갖는 표준 기계 $M'$이 있어, 모든 $x \in B^*$에서 다음이 성립한다. $M$이 $I_M(x)$에서 멈추는 것은 정확히 $M'$이 $I_{M'}(x)$에서 멈출 때이고, $M$이 $q_+$로 멈추는 것은 정확히 $M'$이 $2$로 멈출 때이다. $M$의 처음 상태가 멈춤 상태가 아니면 두 기계의 멈춘 시각이 같고, 멈춤 상태이면 $M$의 멈춘 시각은 $0$, $M'$의 멈춘 시각은 $1$이다. 따라서 $M$이 $B$ 위의 언어 $L$을 $T$ 시간 안에 결정하면 $M'$은 $L$을 $T(n) + 1$ 시간 안에 결정한다.
2. (부호는 기계를 정한다) $M$, $M'$이 표준 기계이고 $\operatorname{desc}(M)$과 $\operatorname{desc}(M')$이 모두 $w \in \{0, 1\}^*$의 앞부분이면 $M = M'$이다. 따라서 $M$에 $\operatorname{desc}(M)$을 대응시키는 함수는 단사이고, 모든 $z \in \{0, 1\}^*$에서 $M_{\operatorname{desc}(M) z} = M$이다.
3. (다항 시간에 읽기)
   - (i) 언어 $\{w \in \{0, 1\}^* : w\text{의 앞부분인 부호가 있다}\}$와 부호 전체의 언어는 $\mathsf{P}$에 속한다. $w$에서 값이 $\operatorname{tab}(M_w)$, $1^{u(w)}$, $1^{v(w)}$인 함수는 $\mathsf{FP}$의 원소이다.
   - (ii) 모든 $w$에서 $u(w) \le |w| + 5$, $v(w) \le |w| + 5$이고, $w$의 앞부분인 부호가 있으면 $u(w) + v(w) \le |w|$이다.
   - (iii) $w \in \{0, 1\}^*$, $s, t \in \{1\}^*$이라 하고 $q = |s|$, $g = |t|$라 하자. $1 \le q \le u(w)$, $1 \le g \le v(w)$이고 $M_w$의 전이함수가 $\delta(q, g - 3) = (q', b, d)$일 때 값이 차례로 $1^{q'}$, $1^{b+3}$, $1^{d+2}$이고, 그 밖의 $q$, $g$에서 값이 $\varepsilon$인 세 함수 $\operatorname{next}(w, s, t)$, $\operatorname{write}(w, s, t)$, $\operatorname{move}(w, s, t)$는 $\mathsf{FP}$의 원소이다. $q$가 멈춤 상태일 때에는 (다)에 따라 $q' = q$, $b = g - 3$, $d = 0$이다.
4. (늘이기) $M$이 표준 기계이면 $l \ge |\operatorname{desc}(M)|$인 모든 수 $l$에 대하여 $|w| = l$이고 $M_w = M$인 $w \in \{0, 1\}^*$가 있다. $w = \operatorname{desc}(M) 0^{l - |\operatorname{desc}(M)|}$이 그렇다.
5. (기계의 번호) $j \ge 1$에 $M_{\operatorname{word}(j)}$를 대응시키는 함수는 양의 정수 전체에서 표준 기계 전체의 집합으로 가는 전사이고, 표준 기계마다 그 기계로 가는 $j$가 무한히 많다. 표준 기계 $M$에 $\operatorname{val}(1 \operatorname{desc}(M))$을 대응시키는 함수는 표준 기계 전체의 집합에서 양의 정수 전체로 가는 단사이다.
:::

:::english
Turing machines, states, transition functions and their conditions (a), (b), (c), data letters and initial configurations are as in "Turing machine"; input alphabets, accepting and rejecting states, and deciding within a time are as in "time and space of a Turing machine". $\mathsf{FP}$ and $\mathsf{P}$ are as in "polynomial-time functions", lists $[\dots]_c$ as in "polynomial-time operations on lists", $\operatorname{val}$ and $\operatorname{word}$ as in "binary arithmetic in polynomial time". Words and languages are as in "languages and operations on languages", prefixes as in "strings of symbols". The conventions ${\blacktriangleright} = -2$, $\square = -1$, $\# = 2$, $\mathtt{,} = 3$, $\mathtt{;} = 4$ are also those of "Turing machine".

**Standard machines.** For integers $u \ge 3$, $v \ge 5$, a Turing machine with $1$ tape, set of states $\{1, 2, \dots, u\}$, set of letters $\{-2, -1, 0, \dots, v - 3\}$, initial state $1$ and set of halting states $\{2, 3\}$, where $2$ is the accepting and $3$ the rejecting state, is called a **standard machine**. The **number** of a letter $a$ is $a + 3$. There are $v$ letters and their numbers are $1, \dots, v$. $0$, $1$, $\#$ are data letters of every standard machine.

**The word of the transition table.** Let $M$ be a standard machine as above with transition function $\delta$. For a state $q$ that is not halting and $1 \le g \le v$ with $\delta(q, g - 3) = (q', b, d)$ put
$$
\begin{aligned}
&\operatorname{row}_M(q, g) \\
&\quad = [1^q, 1^g, 1^{q'}, 1^{b+3}, 1^{d+2}]_{\mathtt{,}}.
\end{aligned}
$$
Arrange the pairs $(q, g)$ in the order $q = 1, 4, 5, \dots, u$ and, for equal $q$, in the order $g = 1, \dots, v$. The list terminated by $\#$ whose first item is $[1^u, 1^v]_{\mathtt{,}}$ and whose further items are the $\operatorname{row}_M(q, g)$ in this order is called $\operatorname{tab}(M)$. It has $1 + (u - 2)v$ items.

**Codes.** With the homomorphism $\varphi : \{1, \mathtt{,}, \#, \mathtt{;}\}^* \to \{0, 1\}^*$ given by $\varphi(1) = 11$, $\varphi(\mathtt{,}) = 01$, $\varphi(\#) = 10$, $\varphi(\mathtt{;}) = 00$, the word
$$
\operatorname{desc}(M) = \varphi(\operatorname{tab}(M)\mathtt{;})
$$
is called the **code** of $M$.

**The machine meant by a word.** Let $M_{\mathrm{rej}}$ be the standard machine with $u = 3$, $v = 5$ and $\delta(1, a) = (3, a, 0)$ for all $a \in \{-2, \dots, 2\}$. For $w \in \{0, 1\}^*$ put $M_w = M$ if there is a standard machine $M$ such that $\operatorname{desc}(M)$ is a prefix of $w$, and $M_w = M_{\mathrm{rej}}$ otherwise. By (2) there is at most one such $M$. The numbers of states and of letters of $M_w$ are written $u(w)$, $v(w)$.

The following hold.

1. (Passing to standard form) Let $M$ be a Turing machine with $1$ tape whose set of halting states is $\{q_+, q_-\}$ with two distinct states, and let $B$ be an input alphabet all of whose elements are data letters of $M$ and are at least $0$. Then there is a standard machine $M'$, having all elements of $B$ as data letters, such that the following holds for all $x \in B^*$. $M$ halts from $I_M(x)$ exactly when $M'$ halts from $I_{M'}(x)$, and $M$ halts in $q_+$ exactly when $M'$ halts in $2$. If the initial state of $M$ is not halting, the halting times of the two machines are equal; if it is halting, the halting time of $M$ is $0$ and that of $M'$ is $1$. Hence if $M$ decides the language $L$ over $B$ in time $T$, then $M'$ decides $L$ in time $T(n) + 1$.
2. (Codes determine machines) If $M$, $M'$ are standard machines and $\operatorname{desc}(M)$ and $\operatorname{desc}(M')$ are both prefixes of $w \in \{0, 1\}^*$, then $M = M'$. Hence the function sending $M$ to $\operatorname{desc}(M)$ is injective, and $M_{\operatorname{desc}(M) z} = M$ for all $z \in \{0, 1\}^*$.
3. (Reading in polynomial time)
   - (i) The language of all $w \in \{0, 1\}^*$ that have a code as a prefix and the language of all codes are in $\mathsf{P}$. The functions with values $\operatorname{tab}(M_w)$, $1^{u(w)}$, $1^{v(w)}$ at $w$ are in $\mathsf{FP}$.
   - (ii) For all $w$ we have $u(w) \le |w| + 5$, $v(w) \le |w| + 5$, and $u(w) + v(w) \le |w|$ if some code is a prefix of $w$.
   - (iii) Let $w \in \{0, 1\}^*$, $s, t \in \{1\}^*$, $q = |s|$, $g = |t|$. The three functions $\operatorname{next}(w, s, t)$, $\operatorname{write}(w, s, t)$, $\operatorname{move}(w, s, t)$ with values $1^{q'}$, $1^{b+3}$, $1^{d+2}$, respectively, if $1 \le q \le u(w)$, $1 \le g \le v(w)$ and the transition function of $M_w$ has $\delta(q, g - 3) = (q', b, d)$, and with value $\varepsilon$ for all other $q$, $g$, are in $\mathsf{FP}$. If $q$ is a halting state, then $q' = q$, $b = g - 3$, $d = 0$ by (c).
4. (Padding) If $M$ is a standard machine, then for every number $l \ge |\operatorname{desc}(M)|$ there is $w \in \{0, 1\}^*$ with $|w| = l$ and $M_w = M$, namely $w = \operatorname{desc}(M) 0^{l - |\operatorname{desc}(M)|}$.
5. (Numbering the machines) The function sending $j \ge 1$ to $M_{\operatorname{word}(j)}$ is a surjection from the positive integers onto the set of all standard machines, and for every standard machine infinitely many $j$ are sent to it. The function sending a standard machine $M$ to $\operatorname{val}(1 \operatorname{desc}(M))$ is an injection from the set of all standard machines into the positive integers.
:::

## 직관

악보는 음악이 아니라 종이에 적힌 기호이지만, 악보를 읽을 줄 아는 사람은 거기서 음악을 되살립니다. 튜링 기계의 전이표도 종이에 적힌 유한한 표입니다. 표를 한 줄로 이어 적으면 단어 하나가 되고, 그 단어를 다른 기계의 입력으로 줄 수 있습니다. "이 기계는 이 입력에서 어떻게 되는가"를 기계에게 물으려면 이렇게 기계를 단어로 적어야 합니다.

적는 방법은 여러 가지지만 한 가지로 정해 두어야 합니다. 상태와 글자의 이름은 계산에 영향을 주지 않으므로, 처음 상태를 $1$, 수용을 $2$, 거부를 $3$으로 통일합니다. 표의 줄도 순서를 정해 빠짐없이 적습니다. 그러면 기계 하나에 부호가 하나이고, 단어가 부호인지는 줄마다 숫자의 범위를 보면 알 수 있습니다.

부호가 아닌 단어도 버리지 않고 정해 둔 기계 $M_{\mathrm{rej}}$를 뜻하게 합니다. "$w$가 부호이면"이라는 말을 매번 붙이지 않아도 되기 때문입니다. 부호의 끝에는 $\mathtt{;}$이 있어서 어디까지가 부호인지 스스로 알려 줍니다. 그 뒤에 무엇을 더 붙여도 같은 기계로 읽습니다. 책의 마지막 장 뒤에 빈 종이를 끼워 두꺼운 책을 만드는 것과 같습니다. 내용은 같지만 길이는 원하는 만큼 늘릴 수 있습니다. 이것이 (4)의 늘이기입니다.

단어를 $\operatorname{word}(1), \operatorname{word}(2), \dots$로 늘어놓을 수 있으므로 기계도 $M_{\operatorname{word}(1)}, M_{\operatorname{word}(2)}, \dots$로 늘어놓을 수 있습니다. 같은 기계가 여러 번 나오지만 빠지는 표준 기계는 없습니다.

## 성질의 증명

:::proof
[[turing-machine|튜링 기계]]의 번호는 "TM", [[building-turing-machines|튜링 기계 이어 붙이기]]의 번호는 "BT", [[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 번호는 "BA"를 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 합성과 경우 나누기와 논리 연산은 CL (1)–(4)에 의하며 다시 적지 않는다.

**(1)** $M = (1, \Gamma, Q, q_0, \{q_+, q_-\}, \delta)$라 하자.

*처음 상태.* $q_0$이 멈춤 상태이면 $Q$에 없는 정수 $q_*$를 하나 더하고, 처음 상태를 $q_*$로 바꾸고, 모든 글자 $a$에서 $\delta(q_*, a) = (q_0, a, 0)$으로 정한다. 조건 (가)–(다)가 성립한다. 이 기계는 $x$의 처음 배치에서 한 걸음 뒤에 상태가 $q_0$이고 테이프와 머리가 그대로인 배치가 되어 멈추므로, 멈춘 시각이 $1$이고 멈춘 상태가 $M$과 같다. $M$의 멈춘 시각은 $0$이다. 이제 처음 상태가 멈춤 상태가 아니라고 해도 된다. 그러면 처음 상태, $q_+$, $q_-$가 서로 다르므로 상태는 $3$개 이상이다.

*이름 바꾸기.* $Q$의 원소가 $u$개이면, $q_0$을 $1$, $q_+$를 $2$, $q_-$를 $3$으로 보내는 전단사 $Q \to \{1, \dots, u\}$가 있다. 글자에서는 ${\blacktriangleright}$, $\square$와 $B$의 원소를 그대로 두고, $\Gamma$의 나머지 글자를 $B$의 원소와 $0, 1, 2$보다 모두 큰 서로 다른 정수로 보내는 단사 $\psi$를 잡는다. $v \ge 5$를, $B$의 원소와 $\psi$의 값과 $2$가 모두 $v - 3$ 이하가 되게 잡는다. TM (4)에 의해 옮긴 기계는 $x \in B^*$의 처음 배치를 $\psi \circ x = x$의 처음 배치로 하여 같은 시각에 대응하는 상태로 멈추거나, 함께 멈추지 않는다.

*글자 늘리기.* 옮긴 기계의 글자의 집합은 $\{-2, -1, \dots, v - 3\}$에 포함된다. BT (7)의 (i)을 테이프 $1$개와 항등함수로 써서 글자의 집합을 이것으로 늘린다. TM (5)의 (ii), (iii)에 의해 멈추는지, 멈춘 시각, 멈춘 상태가 같다. 이것이 $M'$이다. 마지막 문장은 멈춘 시각이 많아야 $1$ 늘어나는 것에서 나온다.

**(2)** $\varphi$는 글자 넷에서 길이 $2$인 단어 전체로 가는 전단사를 늘린 것이다. $\operatorname{desc}(M)$이 $w$의 앞부분이면, $w$를 앞에서부터 두 글자씩 끊을 때 블록 $00$이 처음 나오는 곳까지가 $\operatorname{desc}(M)$이다. $\operatorname{tab}(M)$에 $\mathtt{;}$이 나오지 않기 때문이다. 따라서 $\operatorname{desc}(M) = \operatorname{desc}(M')$이고, BF (5)의 (i)에 의해 $\operatorname{tab}(M) = \operatorname{tab}(M')$이다. LO (1)의 (i)에 의해 목록은 항을 정하므로, 첫 항에서 $u$, $v$가, 나머지 항에서 멈춤 상태가 아닌 상태의 전이가 모두 정해진다. 멈춤 상태의 전이는 (다)로 정해지므로 $M = M'$이다.

**(3)** (i) $|w|$를 $2$로 나눈 몫을 $h$라 하자. $w$의 처음 $2h$글자를 떼어 $\varphi$로 되돌린 단어를 $w'$이라 하고 $T(w) = \operatorname{before}_{\mathtt{;}}(w')$으로 둔다. 길이가 짝수인 $0$, $1$의 단어는 모두 $\varphi$의 값이므로, $w'$은 $w$의 블록을 차례로 되돌린 것이다. BF (2)의 (v), (3)의 (i), (5)의 (ii)와 CL (7)에 의해 $T \in \mathsf{FP}$이다. $M$이 표준 기계일 때 $\operatorname{desc}(M)$이 $w$의 앞부분인 것은 정확히 $w'$에 $\mathtt{;}$이 나오고 $T(w) = \operatorname{tab}(M)$일 때이다. 따라서 "$y \in \{1, \mathtt{,}, \#\}^*$이고 $y = \operatorname{tab}(M)$인 표준 기계 $M$이 있다"가 $\mathsf{P}$에 속한다는 것을 보이면 된다. 이 관계는 다음이 모두 성립하는 것과 같다.
- $y$는 $\#$으로 끝맺은 목록이고 항이 하나 이상이며, 모든 항이 $\mathtt{,}$로 끝맺은 목록이다. 이때 이 겹 목록의 가장 안쪽 항은 $\{1\}^*$의 원소이다.
- 첫 항은 항이 $2$개이고, 그 길이를 $u$, $v$라 하면 $u \ge 3$, $v \ge 5$이다.
- $y$의 항은 $1 + (u - 2)v$개이다.
- $i \ge 2$이면 $i$번째 항은 항이 $5$개이다. $i - 2 = kv + e$, $0 \le e < v$라 하고 다섯 항의 길이를 $q$, $g$, $q'$, $b'$, $d'$이라 하면, $q$는 $k = 0$일 때 $1$, $k \ge 1$일 때 $k + 3$이고 $g = e + 1$이며 $1 \le q' \le u$, $1 \le b' \le v$, $1 \le d' \le 3$이다.
- 앞의 줄에서 $g = 1$인 것과 $b' = 1$인 것은 같고, $g = 1$이면 $d' \ge 2$이다.

앞의 네 줄은 $y$가 표의 꼴이라는 것이고, 마지막 줄은 조건 (가), (나)이다. ${\blacktriangleright}$의 번호가 $1$이기 때문이다. 꼴이 맞으면 표에서 $\delta$를 읽고 멈춤 상태에서는 (다)로 정하면 표준 기계를 얻고, 그 표의 단어가 $y$이다. 조건은 항마다 묻는 유계 한정과 길이의 셈이므로 LO (1), (4)의 (ii), (8)과 BF (2), (4)에 의해 $\mathsf{P}$에 속한다. $k$, $e$는 BF (2)의 (v)로 얻는다. 부호 전체의 언어는 "$w$의 앞부분인 부호가 있고 $w = \varphi(T(w)\mathtt{;})$"이다.

$\operatorname{tab}(M_w)$는 $w$의 앞부분인 부호가 있으면 $T(w)$, 없으면 정해 둔 단어 $\operatorname{tab}(M_{\mathrm{rej}})$이다. $1^{u(w)}$과 $1^{v(w)}$은 그 첫 항의 두 항이다.

(ii) 부호가 $w$의 앞부분이면 $|w| \ge 2 |\operatorname{tab}(M_w)| \ge u(w) + v(w)$이다. 첫 항에 $1$이 $u(w) + v(w)$개 있기 때문이다. 없으면 $u(w) = 3$, $v(w) = 5$이다.

(iii) $q$, $g$가 범위를 벗어났는지, $q$가 $2$나 $3$인지로 경우를 나눈다. $q \in \{2, 3\}$이면 값은 $1^q$, $1^g$, $1^2$이다. 그 밖에는 $q = 1$이면 $k = 0$, $q \ge 4$이면 $k = q - 3$으로 두면 $\operatorname{row}(q, g)$는 $\operatorname{tab}(M_w)$의 $kv(w) + g + 1$번째 항이고, 구하는 값은 그 항의 셋째, 넷째, 다섯째 항이다. 번호의 단항 표기는 BF (2)의 (i), (ii)로, 항은 LO (1)의 (iii)으로 얻는다.

**(4)** (2)에 의한다.

**(5)** $M$이 표준 기계이면 (4)의 $w$마다 $M_w = M$이고, BA (7)에 의해 $w = \operatorname{word}(j)$인 $j$가 $w$마다 하나씩 있다. 이런 $w$는 길이마다 하나 이상이므로 $j$는 무한히 많다. 둘째 함수는 단사 $\operatorname{desc}$와, BA (7)에 의해 단사인, $x$에 $\operatorname{val}(1x)$를 대응시키는 함수의 합성이다.
:::

## 예시와 반례

:::example[가장 작은 부호를 읽어 보기]
$M_{\mathrm{rej}}$는 $u = 3$, $v = 5$이고 멈춤 상태가 아닌 상태가 $1$뿐이므로 표의 항은 $1 + 5 = 6$개입니다. $\operatorname{tab}(M_{\mathrm{rej}})$의 앞부분은 다음과 같습니다.
$$
\begin{aligned}
&111\mathtt{,}11111\mathtt{,}\# \\
&1\mathtt{,}1\mathtt{,}111\mathtt{,}1\mathtt{,}11\mathtt{,}\# \\
&1\mathtt{,}11\mathtt{,}111\mathtt{,}11\mathtt{,}11\mathtt{,}\#
\end{aligned}
$$
둘째 줄은 "상태 $1$에서 ${\blacktriangleright}$(번호 $1$)를 읽으면 상태 $3$으로 가고 ${\blacktriangleright}$를 쓰고 움직이지 않는다($d + 2 = 2$)"입니다. 셋째 줄은 $\square$(번호 $2$)를 읽을 때입니다.
:::

:::example[뒤에 붙인 글자는 읽지 않는다]
$w = \operatorname{desc}(M)$이면 $w0$, $w1$, $w0110$이 모두 $M$을 뜻합니다. $w0$은 길이가 홀수라 두 글자씩 끊으면 마지막 한 글자가 남지만, 그 전에 블록 $00$을 만나 읽기를 마치므로 상관없습니다.
:::

:::counterexample[값만으로는 단어를 가를 수 없다]
(5)에서 $\operatorname{val}(\operatorname{desc}(M))$ 대신 $\operatorname{val}(1\operatorname{desc}(M))$을 쓴 것은 $\operatorname{word}$의 번호와 맞추기 위해서입니다. 일반으로 $\operatorname{val}(w)$는 단어를 정하지 않습니다. $\operatorname{val}(01) = \operatorname{val}(1) = 1$입니다. 앞에 $1$을 붙이면 $5$와 $3$으로 갈라집니다.
:::

:::counterexample[처음 상태가 멈춤 상태인 기계]
처음 상태가 $q_+$인 기계는 모든 입력을 $0$걸음에 수용합니다. 이 기계의 이름만 바꾸어서는 표준 기계가 되지 않습니다. 표준 기계에서는 처음 상태 $1$과 수용 상태 $2$가 다르기 때문입니다. 그래서 (1)은 처음 상태를 새로 더하고 한 걸음을 더 씁니다. $\delta(1, a) = (2, a, 0)$인 기계가 같은 언어를 $1$걸음에 결정합니다.
:::

## 확인 질문

:::check[상태가 u 개, 글자가 v 개인 표준 기계의 표 tab(M) 에는 줄이 몇 개 있고, 왜 멈춤 상태의 줄은 적지 않을까요?]
첫 항을 빼면 $(u - 2)v$개입니다. 멈춤 상태 $2$, $3$에서는 튜링 기계의 조건 (다)에 의해 상태도 글자도 바꾸지 않고 움직이지도 않습니다. 모든 기계에서 같으므로 적을 것이 없습니다.
:::

:::check[부호 전체에 번호를 붙일 때 "무한히 많은 j 가 같은 기계로 간다"는 것은 왜 문제가 되지 않을까요?]
표준 기계가 하나도 빠지지 않는다는 것만 있으면, 모든 기계에 대해 차례로 무언가를 할 수 있습니다. 같은 기계를 여러 번 만나는 것은 해가 되지 않습니다. 번호가 하나씩이기를 바라면 (5)의 둘째 함수처럼 부호 자체의 번호를 쓰면 됩니다.
:::
